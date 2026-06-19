# ChronosGrid — Financial Operations Dashboard

![Build](https://img.shields.io/badge/build-passing-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![Node](https://img.shields.io/badge/node-18-339933)
![Kubernetes](https://img.shields.io/badge/kubernetes-EKS-326ce5)
![Terraform](https://img.shields.io/badge/terraform-%3E%3D1.0-7B42BC)

A production-grade, cloud-native platform for **real-time monitoring of global
financial settlement operations** — transaction throughput, system health, risk
alerts, and cross-market liquidity — with a complete DevOps toolchain
(Terraform, Kubernetes, Jenkins CI/CD, Prometheus/Grafana, ELK, and Vault).

---

## Architecture Overview

```
Browser ─► Route53 ─► WAF/Shield ─► ALB ─► nginx (React SPA)
                                              │ /api/*
                                              ▼
                                     Express API (Node.js)
                                              │
                                              ▼
                                   PostgreSQL (RDS, Multi-AZ)

Observability:  Pods ─► Prometheus ─► Grafana / Alertmanager
Logging:        Pods ─► Filebeat ─► Logstash ─► Elasticsearch ─► Kibana
Secrets:        Pods ─► Vault (KV v2, K8s auth)
CI/CD:          Git ─► Jenkins ─► ECR ─► EKS
```

See [docs/architecture.md](docs/architecture.md) for the full design.

---

## Prerequisites

| Tool | Version | Purpose |
|------|---------|---------|
| **Node.js** | ≥ 18 | Build/run frontend & backend |
| **Docker** | ≥ 24 | Build & run container images |
| **Terraform** | ≥ 1.0 | Provision AWS infrastructure |
| **kubectl** | ≥ 1.28 | Manage Kubernetes workloads |
| **AWS CLI** | ≥ 2.x | Authenticate to AWS / EKS / ECR |
| **Helm** *(optional)* | ≥ 3 | Install ingress-nginx, metrics-server |

---

## Quick Start (Local)

1. **Clone the repository**
   ```bash
   git clone <repo-url> chronosgrid-devops && cd chronosgrid-devops
   ```
2. **Start the full stack with Docker Compose**
   ```bash
   cp .env.example .env   # if needed; defaults work out of the box
   docker compose up --build
   ```
3. **Open the app** at **http://localhost** (frontend) — the API is on
   **http://localhost:5000** and pgAdmin on **http://localhost:5050**.
4. **(Optional) Seed the database** with sample data:
   ```bash
   docker compose exec backend npm run seed
   ```
5. **Stop the stack**
   ```bash
   docker compose down            # add -v to also remove volumes
   ```

> **macOS note:** port 5000 is used by AirPlay Receiver. Disable it
> (*System Settings → General → AirDrop & Handoff*) or remap the backend port.

### Run services individually
```bash
# Backend
cd backend && npm install && npm start        # http://localhost:5000

# Frontend
cd frontend && npm install && npm start        # http://localhost:3000
```

---

## Folder Structure

```
chronosgrid-devops/
├── frontend/      React 18 dashboard (nginx-served) + Dockerfile
├── backend/       Node.js/Express REST API + PostgreSQL layer + Dockerfile
├── terraform/     AWS IaC: VPC, EKS, RDS, ECR, S3, KMS, ALB
├── kubernetes/    Deployments, services, ingress, HPA, configmap, secrets
├── jenkins/       CI/CD pipeline (Jenkinsfile), Jenkins on K8s, plugins
├── monitoring/    Prometheus config, alert rules, Grafana dashboard
├── elk/           Logstash, Elasticsearch config, Kibana dashboards
├── vault/         Vault config, bootstrap script, K8s deployment
├── docs/          Architecture, DR plan, runbook, Jenkins setup
├── docker-compose.yml
└── README.md
```

---

## Environment Variables

| Variable | Used by | Example | Description |
|----------|---------|---------|-------------|
| `NODE_ENV` | backend | `production` | Runtime environment |
| `PORT` | backend | `5000` | API listen port |
| `DB_HOST` | backend | `postgres` | Database host (service name / RDS endpoint) |
| `DB_PORT` | backend | `5432` | Database port |
| `DB_NAME` | backend | `chronosgrid` | Database name |
| `DB_USER` | backend | `admin` | Database user |
| `DB_PASSWORD` | backend | `chronospass123` | Database password (use Vault in prod) |
| `CORS_ORIGIN` | backend | `http://localhost` | Allowed frontend origin |
| `POSTGRES_DB` | postgres | `chronosgrid` | Bootstrap DB name |
| `POSTGRES_USER` | postgres | `admin` | Bootstrap DB user |
| `POSTGRES_PASSWORD` | postgres | `chronospass123` | Bootstrap DB password |
| `REACT_APP_API_URL` | frontend | `http://localhost/api` | API base URL |

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Service health + uptime |
| `GET` | `/api/transactions` | 20 most recent transactions |
| `POST` | `/api/transactions` | Create a transaction (`amount, source, destination, currency`) |
| `GET` | `/api/system-status` | Status of the 6 core services |
| `GET` | `/api/alerts` | Risk alerts (HIGH/MEDIUM/LOW) |
| `GET` | `/api/liquidity` | Liquidity % per market |
| `GET` | `/api/metrics` | KPI metrics (tps, volume, nodes, error rate) |

```bash
curl http://localhost:5000/api/health
```

---

## Deploy to AWS

1. **Provision infrastructure**
   ```bash
   cd terraform
   cp terraform.tfvars.example terraform.tfvars   # set db_password etc.
   terraform init        # requires the S3 backend bucket (see terraform/README.md)
   terraform plan
   terraform apply
   ```
2. **Connect kubectl to EKS**
   ```bash
   aws eks update-kubeconfig --name chronosgrid-cluster --region us-east-1
   ```
3. **Build & push images** (or let Jenkins do it)
   ```bash
   aws ecr get-login-password --region us-east-1 | docker login --username AWS \
     --password-stdin <ACCOUNT>.dkr.ecr.us-east-1.amazonaws.com
   docker build -t <ACCOUNT>.dkr.ecr.us-east-1.amazonaws.com/chronosgrid-backend:latest ./backend
   docker push <ACCOUNT>.dkr.ecr.us-east-1.amazonaws.com/chronosgrid-backend:latest
   # repeat for frontend
   ```
4. **Deploy workloads**
   ```bash
   kubectl apply -f kubernetes/
   kubectl get all -n chronosgrid
   ```
5. **Set up CI/CD** — see [docs/jenkins-setup.md](docs/jenkins-setup.md).

---

## Access Monitoring

| Tool | URL (port-forward example) | Purpose |
|------|----------------------------|---------|
| **Grafana** | `kubectl -n monitoring port-forward svc/grafana 3000:3000` → http://localhost:3000 | Dashboards & metrics |
| **Prometheus** | `kubectl -n monitoring port-forward svc/prometheus 9090:9090` → http://localhost:9090 | Metrics & alerts |
| **Kibana** | `kubectl -n elk port-forward svc/kibana 5601:5601` → http://localhost:5601 | Log analytics |
| **Vault** | `kubectl -n vault port-forward svc/vault 8200:8200` → http://localhost:8200 | Secrets UI |

Import [monitoring/grafana-dashboard.json](monitoring/grafana-dashboard.json)
into Grafana and [elk/kibana-dashboard.ndjson](elk/kibana-dashboard.ndjson) into
Kibana.

---

## Troubleshooting

| # | Issue | Resolution |
|---|-------|------------|
| 1 | **`EADDRINUSE: port 5000`** (macOS) | AirPlay Receiver uses 5000. Disable it in System Settings, or set `PORT=5001`. |
| 2 | **Frontend shows mock data, not live** | Backend unreachable or API base mismatch. Confirm backend is up (`curl /api/health`) and `REACT_APP_API_URL` is correct. |
| 3 | **`terraform init` fails on S3 backend** | The state bucket/lock table must exist first (see `terraform/README.md`), or comment out the `backend "s3"` block for local state. |
| 4 | **Pods stuck in `ImagePullBackOff`** | Replace `<ACCOUNT_ID>` in the K8s deployment images and ensure nodes have ECR pull permission. |
| 5 | **HPA shows `<unknown>` targets** | `metrics-server` isn't installed. `kubectl apply -f https://github.com/kubernetes-sigs/metrics-server/releases/latest/download/components.yaml`. |

More operational procedures: [docs/runbook.md](docs/runbook.md).

---

## Contributing

1. Fork and create a feature branch: `git checkout -b feature/my-change`.
2. Follow existing code style; run linters/tests before pushing.
3. Commit with clear messages; keep PRs focused and small.
4. Open a Pull Request against `main` with a description and testing notes.
5. CI (Jenkins) must pass — lint, tests, build, and security scan — before merge.

---

## License

Released under the **MIT License**. See [LICENSE](LICENSE) for details.
