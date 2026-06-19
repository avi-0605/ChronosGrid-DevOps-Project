# ChronosGrid — Architecture Document

| | |
|---|---|
| **Document version** | 1.0 |
| **Last updated** | 2026-06-15 |
| **Owner** | Platform Engineering |
| **Status** | Approved |

---

## 1. Executive Overview

**ChronosGrid Financial Operations** is a cloud-native platform for real-time
monitoring and management of global financial settlement. It provides an
operations dashboard surfacing transaction throughput, system health, risk
alerts, and cross-market liquidity, backed by a REST API and a PostgreSQL data
store.

The platform is engineered for **high availability, horizontal scalability,
defense-in-depth security, and full observability**, deployed on AWS using
managed Kubernetes (EKS), infrastructure-as-code (Terraform), and a complete
CI/CD + monitoring + logging + secrets-management toolchain.

---

## 2. Architecture Principles

| Principle | How it is realized |
|-----------|--------------------|
| **Availability** | Multi-AZ EKS + Multi-AZ RDS, 3 replicas per service, health probes, rolling updates, Route 53 cross-region failover. |
| **Scalability** | Stateless services behind HPAs (CPU/memory driven), EKS managed node group autoscaling, connection-pooled DB. |
| **Security** | Private subnets, least-privilege IAM/SGs, KMS encryption at rest, Vault-managed secrets, non-root containers, image scanning. |
| **Observability** | Prometheus metrics, Grafana dashboards, ELK centralized logging, alerting rules with defined RTO/RPO. |
| **Reproducibility** | Everything as code: Terraform (infra), Kubernetes manifests (workloads), Git as source of truth, immutable images. |

---

## 3. Component Descriptions

### Frontend (React + nginx)
Single-page React 18 dashboard served by nginx. nginx serves the static build,
applies gzip + cache headers, and reverse-proxies `/api/*` to the backend.
Runs as 3 replicas behind a LoadBalancer service, autoscaled 2–8.

### Backend (Node.js + Express)
Stateless REST API exposing health, transactions, system-status, alerts,
liquidity, and metrics endpoints. Uses a `pg` connection pool to PostgreSQL,
degrades gracefully to mock data if the DB is unavailable, and supports
graceful shutdown on `SIGTERM` for zero-downtime rollouts. 3 replicas,
autoscaled 2–10.

### Database (PostgreSQL / RDS)
PostgreSQL 14 on RDS, Multi-AZ, KMS-encrypted, 7-day automated backups with
point-in-time recovery. Reachable only from the EKS security group on port
5432. A StatefulSet variant exists for local/dev.

### Container Registry (ECR)
Two repositories (`chronosgrid-backend`, `chronosgrid-frontend`) with
scan-on-push enabled; images are tagged with the CI build number plus `latest`.

### CI/CD (Jenkins)
Declarative pipeline: checkout → code quality → tests → build → Trivy scan →
push to ECR → deploy to EKS → smoke test → Slack notify. Runs on Kubernetes
with an RBAC service account permitted to deploy workloads.

### Observability (Prometheus + Grafana)
Prometheus scrapes pods, the backend, node-exporter, and blackbox-exporter,
and evaluates alert rules. Grafana visualizes throughput, error rate, resource
usage, and latency percentiles.

### Logging (ELK)
Filebeat → Logstash (grok/JSON parsing, GeoIP, enrichment) → Elasticsearch
(daily indices, 30-day ILM) → Kibana dashboards for log analytics.

### Secrets (Vault)
HashiCorp Vault stores database, API, and AWS secrets in KV v2. Backend pods
authenticate via Kubernetes/AppRole auth and receive least-privilege read
access scoped to `secret/chronosgrid/*`.

---

## 4. Network Architecture

- **VPC** `10.0.0.0/16` spanning two Availability Zones.
- **Public subnets** (`10.0.1.0/24`, `10.0.2.0/24`) host the ALB and NAT
  Gateway; routed to the Internet Gateway.
- **Private subnets** (`10.0.3.0/24`, `10.0.4.0/24`) host EKS worker nodes and
  RDS; outbound internet via the NAT Gateway only — **no inbound from the
  internet**.
- **Security groups** enforce segmentation:
  - ALB SG: 80/443 from the internet.
  - EKS SG: 443/6443 within the VPC.
  - RDS SG: 5432 **only** from the EKS SG.

```
                          Internet
                              │
                        ┌─────▼─────┐
                        │ Route 53  │  (failover us-east-1 → us-west-2)
                        └─────┬─────┘
                              │
                     ┌────────▼────────┐
                     │   AWS WAF/Shield│
                     └────────┬────────┘
                              │
   ┌──────────────────────────▼──────────────────────────┐
   │ VPC 10.0.0.0/16                                      │
   │  ┌───────────── Public Subnets (AZ-a / AZ-b) ─────┐  │
   │  │   ALB        NAT Gateway                        │  │
   │  └───────┬─────────────────────────────────────────┘  │
   │          │ (private routing)                          │
   │  ┌───────▼───────── Private Subnets (AZ-a / AZ-b) ──┐  │
   │  │   EKS Nodes:  [frontend]  [backend]              │  │
   │  │                              │                   │  │
   │  │                        ┌─────▼─────┐             │  │
   │  │                        │ RDS (M-AZ)│             │  │
   │  │                        └───────────┘             │  │
   │  └──────────────────────────────────────────────────┘ │
   └───────────────────────────────────────────────────────┘
```

---

## 5. Security Architecture

- **Defense in depth:** internet → WAF/Shield → ALB → private workloads → DB.
- **Network isolation:** workloads and data in private subnets; tightly scoped
  security groups; RDS unreachable from the internet.
- **Identity & access:** least-privilege IAM roles for EKS cluster/nodes;
  Jenkins RBAC scoped to deploy actions; Vault policies scoped per service.
- **Encryption:** KMS-encrypted RDS and S3 (at rest); TLS in transit (ALB/
  ingress); secrets never committed to Git — managed in Vault.
- **Supply chain:** Trivy image scanning in CI (fails on CRITICAL); ECR
  scan-on-push; immutable, build-number-tagged images.
- **Runtime hardening:** containers run as non-root users; minimal alpine base
  images; resource limits prevent noisy-neighbor exhaustion.

---

## 6. Data Flow

### Request / read path
```
User Browser
   │  HTTPS
   ▼
Route 53 → WAF/Shield → ALB → Ingress/LoadBalancer
   │
   ▼
nginx (frontend pod) ── serves React SPA
   │  /api/* proxied
   ▼
Backend (Express pod) ── pg pool ──► RDS PostgreSQL
   │
   ▼
JSON response ──► Browser renders dashboard
```

### Write path (new transaction)
```
POST /api/transactions
   │ validation (amount/source/destination)
   ▼
Backend creates record (status=Pending)
   │ INSERT
   ▼
RDS PostgreSQL ── persisted (Multi-AZ sync replica)
   │
   ▼
201 Created ──► client; metrics/logs emitted
```

### Observability path
```
Pods ──/metrics──► Prometheus ──► Grafana (dashboards)
                         │
                         └──► Alertmanager ──► Slack / PagerDuty

Pods ──stdout──► Filebeat ──► Logstash ──► Elasticsearch ──► Kibana
```

---

## 7. Scalability Approach

1. **Horizontal pod autoscaling** — backend 2→10, frontend 2→8 on CPU 70% /
   memory 80% thresholds.
2. **Cluster autoscaling** — EKS managed node group `t3.medium`, min 2 / desired
   3 / max 5; scales nodes when pods can't be scheduled.
3. **Stateless services** — no in-pod session state, enabling free horizontal
   scaling and safe rolling updates.
4. **Database scaling** — connection pooling in the backend; read replicas and
   instance-class upgrades for vertical/read scaling.
5. **Edge & caching** — gzip + immutable asset caching at nginx; CloudFront/CDN
   in front for global static delivery and DDoS absorption.

---

## 8. Technology Choices & Justifications

| Area | Choice | Justification |
|------|--------|---------------|
| Frontend | React 18 + nginx | Mature SPA ecosystem; nginx is fast, cache-friendly, and a natural reverse proxy. |
| Backend | Node.js + Express | Lightweight, high-concurrency I/O suited to API workloads; large ecosystem. |
| Database | PostgreSQL (RDS) | ACID guarantees required for financial data; managed Multi-AZ + PITR. |
| Orchestration | Kubernetes (EKS) | Declarative scaling, self-healing, rolling updates; managed control plane. |
| IaC | Terraform | Cloud-agnostic, reviewable, reproducible infrastructure with state locking. |
| CI/CD | Jenkins | Flexible declarative pipelines, strong plugin ecosystem, self-hostable. |
| Monitoring | Prometheus + Grafana | De-facto Kubernetes standard; powerful query + alerting model. |
| Logging | ELK | Scalable full-text search and rich log analytics/visualization. |
| Secrets | Vault | Dynamic secrets, fine-grained policies, audit logging, K8s-native auth. |
| Registry | ECR | Native AWS integration, IAM-based access, built-in image scanning. |

---

*End of Architecture Document v1.0.*
