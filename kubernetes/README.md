# ChronosGrid — Kubernetes Manifests

Manifests to deploy ChronosGrid on Kubernetes (EKS in production, or a local
cluster like minikube/kind for dev).

## Files
| File | Resources |
|------|-----------|
| `namespace.yaml` | `chronosgrid` namespace |
| `configmap.yaml` | Non-secret config (DB host/port/name, NODE_ENV, LOG_LEVEL) |
| `secret.yaml` | DB_USER / DB_PASSWORD (base64) — replace with Vault in prod |
| `backend-deployment.yaml` | Backend API, 3 replicas, probes, rolling update |
| `frontend-deployment.yaml` | nginx/React, 3 replicas, probes |
| `backend-service.yaml` | ClusterIP :5000 (internal) |
| `frontend-service.yaml` | LoadBalancer :80 (internet-facing) |
| `ingress.yaml` | NGINX ingress, `/`→frontend, `/api`→backend, TLS placeholder |
| `hpa.yaml` | Backend HPA (2–10) + frontend HPA (2–8), CPU 70% / mem 80% |
| `postgres-statefulset.yaml` | Single-replica Postgres + 10Gi PVC (dev only) |
| `monitoring-namespace.yaml` | `monitoring` namespace |
| `prometheus-deployment.yaml` | Prometheus + RBAC + config + service |

## Deploy
```bash
kubectl apply -f kubernetes/
```
`kubectl` applies namespaces first within the directory, but to be safe you can
order explicitly:
```bash
kubectl apply -f kubernetes/namespace.yaml
kubectl apply -f kubernetes/monitoring-namespace.yaml
kubectl apply -f kubernetes/
```

## Before applying
1. **Images:** replace `<ACCOUNT_ID>` in the two deployment files with your ECR
   registry (`terraform output ecr_backend_repository_url`).
2. **HPA** needs `metrics-server` installed in the cluster.
3. **Ingress** needs the NGINX ingress controller; set a real host + TLS secret
   (e.g. via cert-manager) in `ingress.yaml`.
4. **Database:** `postgres-statefulset.yaml` is for dev. In production point
   `DB_HOST` in `configmap.yaml` at the RDS endpoint and skip the StatefulSet.

## Verify
```bash
kubectl get all -n chronosgrid
kubectl get hpa -n chronosgrid
kubectl get pods -n monitoring
```
