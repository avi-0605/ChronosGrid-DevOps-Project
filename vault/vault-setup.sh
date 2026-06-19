#!/usr/bin/env bash
# =============================================================================
# Vault initialization & bootstrap for ChronosGrid
# Run once after the Vault server is up. Stores app secrets, creates a policy,
# and wires up AppRole + Kubernetes auth for the backend service.
# =============================================================================
set -euo pipefail

export VAULT_ADDR="${VAULT_ADDR:-http://127.0.0.1:8200}"
INIT_FILE="${INIT_FILE:-./vault-init-keys.json}"

echo "==> Using VAULT_ADDR=${VAULT_ADDR}"

# ---------------------------------------------------------------------------
# 1. Initialize Vault (only if not already initialized).
# ---------------------------------------------------------------------------
if vault status -format=json 2>/dev/null | grep -q '"initialized": false'; then
  echo "==> Initializing Vault (1 key share, threshold 1 for dev)..."
  vault operator init -key-shares=1 -key-threshold=1 -format=json > "${INIT_FILE}"
  echo "==> Unseal keys + root token saved to ${INIT_FILE} (PROTECT THIS FILE)."
fi

# ---------------------------------------------------------------------------
# 2. Unseal and authenticate.
# ---------------------------------------------------------------------------
UNSEAL_KEY=$(jq -r '.unseal_keys_b64[0]' "${INIT_FILE}")
ROOT_TOKEN=$(jq -r '.root_token' "${INIT_FILE}")

if vault status -format=json | grep -q '"sealed": true'; then
  echo "==> Unsealing Vault..."
  vault operator unseal "${UNSEAL_KEY}"
fi

export VAULT_TOKEN="${ROOT_TOKEN}"
echo "==> Authenticated with root token."

# ---------------------------------------------------------------------------
# 3. Enable the KV v2 secrets engine at 'secret/'.
# ---------------------------------------------------------------------------
if ! vault secrets list -format=json | grep -q '"secret/"'; then
  echo "==> Enabling KV v2 secrets engine at secret/..."
  vault secrets enable -path=secret -version=2 kv
fi

# ---------------------------------------------------------------------------
# 4. Store ChronosGrid secrets.
# ---------------------------------------------------------------------------
echo "==> Writing application secrets..."

vault kv put secret/chronosgrid/database \
  username="admin" \
  password="chronospass123" \
  host="chronosgrid-db.xxxxxx.us-east-1.rds.amazonaws.com" \
  port="5432"

vault kv put secret/chronosgrid/api \
  jwt_secret="$(openssl rand -hex 32)" \
  encryption_key="$(openssl rand -hex 32)"

vault kv put secret/chronosgrid/aws \
  access_key="AKIAEXAMPLEKEY" \
  secret_key="EXAMPLEsecretKEYvalue1234567890abcd"

# ---------------------------------------------------------------------------
# 5. Create a read-only policy for the backend application.
# ---------------------------------------------------------------------------
echo "==> Creating backend policy..."
vault policy write chronosgrid-backend - <<'EOF'
# Allow the backend to read (but not write) its secrets.
path "secret/data/chronosgrid/*" {
  capabilities = ["read"]
}
path "secret/metadata/chronosgrid/*" {
  capabilities = ["read", "list"]
}
EOF

# ---------------------------------------------------------------------------
# 6. Enable AppRole auth and bind it to the policy.
# ---------------------------------------------------------------------------
if ! vault auth list -format=json | grep -q '"approle/"'; then
  echo "==> Enabling AppRole auth..."
  vault auth enable approle
fi

vault write auth/approle/role/chronosgrid-backend \
  token_policies="chronosgrid-backend" \
  token_ttl=1h \
  token_max_ttl=4h \
  secret_id_ttl=24h

ROLE_ID=$(vault read -field=role_id auth/approle/role/chronosgrid-backend/role-id)
SECRET_ID=$(vault write -f -field=secret_id auth/approle/role/chronosgrid-backend/secret-id)
echo "==> AppRole role_id:   ${ROLE_ID}"
echo "==> AppRole secret_id: ${SECRET_ID}"

# ---------------------------------------------------------------------------
# 7. Enable Kubernetes auth (so pods authenticate via their service account).
# ---------------------------------------------------------------------------
if ! vault auth list -format=json | grep -q '"kubernetes/"'; then
  echo "==> Enabling Kubernetes auth..."
  vault auth enable kubernetes
fi

# These values come from inside the cluster; adjust when running in-cluster.
if [ -f /var/run/secrets/kubernetes.io/serviceaccount/token ]; then
  vault write auth/kubernetes/config \
    kubernetes_host="https://kubernetes.default.svc" \
    token_reviewer_jwt="$(cat /var/run/secrets/kubernetes.io/serviceaccount/token)" \
    kubernetes_ca_cert=@/var/run/secrets/kubernetes.io/serviceaccount/ca.crt

  vault write auth/kubernetes/role/chronosgrid-backend \
    bound_service_account_names="backend" \
    bound_service_account_namespaces="chronosgrid" \
    policies="chronosgrid-backend" \
    ttl=1h
  echo "==> Kubernetes auth role 'chronosgrid-backend' created."
else
  echo "==> Skipping Kubernetes auth config (not running inside a cluster)."
fi

echo "==> Vault bootstrap complete."
