#!/usr/bin/env bash
# =============================================================================
# ChronosGrid — AWS deployment automation
# Provisions infra with Terraform, builds & pushes images to ECR, deploys to
# EKS, waits for rollout, and prints the application URL.
#
# Prerequisites: aws CLI (authenticated), terraform, docker, kubectl.
# Usage: ./scripts/deploy.sh
# =============================================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
cd "${ROOT_DIR}"

GREEN='\033[0;32m'; RED='\033[0;31m'; NC='\033[0m'
info() { echo -e "${GREEN}==>${NC} $1"; }
fail() { echo -e "${RED}xx${NC} $1"; exit 1; }

# Configurable via environment.
AWS_REGION="${AWS_REGION:-us-east-1}"
CLUSTER_NAME="${CLUSTER_NAME:-chronosgrid-cluster}"
IMAGE_TAG="${IMAGE_TAG:-latest}"

# ---------------------------------------------------------------------------
# 0. Tool checks.
# ---------------------------------------------------------------------------
for tool in aws terraform docker kubectl; do
  command -v "$tool" >/dev/null 2>&1 || fail "$tool is not installed."
done
aws sts get-caller-identity >/dev/null 2>&1 || fail "AWS CLI is not authenticated."

ACCOUNT_ID="$(aws sts get-caller-identity --query Account --output text)"
ECR_REGISTRY="${ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com"
BACKEND_IMAGE="${ECR_REGISTRY}/chronosgrid-backend"
FRONTEND_IMAGE="${ECR_REGISTRY}/chronosgrid-frontend"
info "Deploying to account ${ACCOUNT_ID} in ${AWS_REGION}."

# ---------------------------------------------------------------------------
# 1. Provision infrastructure with Terraform.
# ---------------------------------------------------------------------------
info "Applying Terraform..."
( cd terraform && terraform init -input=false && terraform apply -auto-approve )

# ---------------------------------------------------------------------------
# 2. Authenticate Docker to ECR.
# ---------------------------------------------------------------------------
info "Logging in to ECR..."
aws ecr get-login-password --region "${AWS_REGION}" \
  | docker login --username AWS --password-stdin "${ECR_REGISTRY}"

# ---------------------------------------------------------------------------
# 3. Build and push images.
# ---------------------------------------------------------------------------
info "Building and pushing backend image..."
docker build -t "${BACKEND_IMAGE}:${IMAGE_TAG}" ./backend
docker push "${BACKEND_IMAGE}:${IMAGE_TAG}"

info "Building and pushing frontend image..."
docker build -t "${FRONTEND_IMAGE}:${IMAGE_TAG}" ./frontend
docker push "${FRONTEND_IMAGE}:${IMAGE_TAG}"

# ---------------------------------------------------------------------------
# 4. Configure kubectl for the EKS cluster.
# ---------------------------------------------------------------------------
info "Updating kubeconfig for ${CLUSTER_NAME}..."
aws eks update-kubeconfig --name "${CLUSTER_NAME}" --region "${AWS_REGION}"

# ---------------------------------------------------------------------------
# 5. Apply Kubernetes manifests, pinning the freshly pushed images.
# ---------------------------------------------------------------------------
info "Applying Kubernetes manifests..."
kubectl apply -f kubernetes/

info "Pinning images to the pushed tag..."
kubectl -n chronosgrid set image deployment/backend  "backend=${BACKEND_IMAGE}:${IMAGE_TAG}"
kubectl -n chronosgrid set image deployment/frontend "frontend=${FRONTEND_IMAGE}:${IMAGE_TAG}"

# ---------------------------------------------------------------------------
# 6. Wait for rollout.
# ---------------------------------------------------------------------------
info "Waiting for rollouts to complete..."
kubectl -n chronosgrid rollout status deployment/backend  --timeout=300s
kubectl -n chronosgrid rollout status deployment/frontend --timeout=300s

# ---------------------------------------------------------------------------
# 7. Print the application URL.
# ---------------------------------------------------------------------------
info "Resolving the frontend LoadBalancer endpoint..."
APP_URL="$(kubectl -n chronosgrid get svc frontend \
  -o jsonpath='{.status.loadBalancer.ingress[0].hostname}{.status.loadBalancer.ingress[0].ip}' 2>/dev/null || true)"

echo
if [ -n "${APP_URL}" ]; then
  info "Deployment complete! Application URL: http://${APP_URL}"
else
  info "Deployment complete! The LoadBalancer is still provisioning; check with:"
  echo "    kubectl -n chronosgrid get svc frontend -w"
fi
