# ChronosGrid — Disaster Recovery Plan

| | |
|---|---|
| **Document version** | 1.0 |
| **Last updated** | 2026-06-15 |
| **Classification** | Confidential — Internal Use Only |
| **Owner** | Platform Reliability Engineering |
| **Approvers** | VP Engineering · Head of SRE · CISO |
| **Review cadence** | Quarterly |

---

## 1. Executive Summary

ChronosGrid is a tier-1 financial operations platform processing global
settlement transactions in real time. This Disaster Recovery (DR) plan defines
the procedures, roles, and objectives required to restore service after a
disruptive event.

### Recovery objectives

| Objective | Target | Meaning |
|-----------|--------|---------|
| **RTO** (Recovery Time Objective) | **15 minutes** | Maximum tolerable time to restore service after an incident. |
| **RPO** (Recovery Point Objective) | **5 minutes** | Maximum tolerable data loss measured in time. |

### Scope
This plan covers the production environment: the EKS cluster, RDS PostgreSQL
database, ECR images, S3 state/backups, Vault secrets, and the supporting
networking (VPC, ALB, Route 53) in `us-east-1`, with `us-west-2` as the
designated failover region.

### Roles & responsibilities
| Role | Responsibility |
|------|----------------|
| **Incident Commander (IC)** | Declares the disaster, coordinates response, owns comms. |
| **SRE On-Call** | Executes recovery runbooks, validates service health. |
| **Database Engineer** | Owns RDS recovery / point-in-time restore. |
| **Security Lead** | Leads response for security incidents (ransomware, DDoS). |
| **Comms Lead** | Customer + regulatory notifications. |

---

## 2. Disaster Scenarios

### Scenario 1 — Complete Data Center / Region Failure
**Impact:** Total loss of the primary `us-east-1` region.
**Detection:** CloudWatch composite alarm triggers within **2 minutes** of
health-check failures across multiple AZs.
**Response:** Route 53 health-check-based failover automatically redirects
traffic to the warm-standby stack in `us-west-2`.
**Expected recovery time:** **10 minutes.**

**Recovery steps:**
1. **Confirm the outage.** IC verifies the CloudWatch alarm and AWS Health
   Dashboard to rule out a false positive.
2. **Declare a disaster** and open the incident bridge; notify stakeholders.
3. **Verify Route 53 failover** has shifted the weighted/failover record to the
   `us-west-2` ALB; force the change manually if automatic failover lagged.
4. **Promote the cross-region RDS read replica** in `us-west-2` to a standalone
   primary (`aws rds promote-read-replica`).
5. **Scale the standby EKS node group** in `us-west-2` from warm (min) to full
   capacity to absorb production load.
6. **Update application config** so backends point at the promoted database
   endpoint (ConfigMap / Vault secret update + rolling restart).
7. **Run smoke tests** against the failover region: `/api/health`, a sample
   transaction, and dashboard load.
8. **Communicate restoration** to customers and update the status page; begin
   root-cause analysis and primary-region rebuild.

---

### Scenario 2 — Kubernetes Cluster Failure
**Impact:** EKS control plane or all worker nodes unavailable; application down
while infrastructure (DB, networking) remains healthy.
**Detection:** Prometheus `BackendDown` / `PodCrashLooping` alerts fire;
`kubectl` API becomes unresponsive.
**Response:** Rebuild the cluster from Terraform (in-region or in a new region)
and redeploy manifests from Git.

**Recovery steps:**
1. **Triage** — confirm the cluster (not just one workload) is impaired via
   `kubectl get nodes`, the EKS console, and Prometheus targets.
2. **Provision a replacement cluster** with Terraform:
   `cd terraform && terraform apply` (targets the EKS module).
3. **Update kubeconfig:** `aws eks update-kubeconfig --name chronosgrid-cluster`.
4. **Reapply manifests** from the Git source of truth:
   `kubectl apply -f kubernetes/`.
5. **Restore secrets** by re-enabling Vault auth + injecting credentials, then
   roll the deployments.
6. **Validate** with `kubectl rollout status` and smoke tests, then shift
   traffic back via the LoadBalancer/Ingress.

---

### Scenario 3 — Database Corruption / Failure
**Impact:** Data integrity loss or RDS instance failure.
**Detection:** Spike in application errors visible in Kibana
(`level:ERROR or status_code >= 500`) and the `DatabaseDown` Prometheus alert.
**Response:** RDS point-in-time recovery (PITR) to a timestamp just before
corruption.
**Expected recovery time:** **15 minutes.**

**Recovery steps:**
1. **Stop writes** — scale backend deployments to 0 or enable maintenance mode
   to prevent further corruption.
2. **Identify the recovery point** from Kibana logs / CloudWatch (last known
   good timestamp, within the 5-minute RPO window).
3. **Initiate PITR:** `aws rds restore-db-instance-to-point-in-time` into a new
   instance `chronosgrid-db-restored` at the chosen timestamp.
4. **Validate restored data** — run integrity checks and reconcile recent
   transactions against the settlement ledger.
5. **Repoint the application** — update `DB_HOST` (ConfigMap/Vault) to the
   restored endpoint.
6. **Scale backends back up** and run `kubectl rollout status`.
7. **Smoke test** transaction read/write paths; confirm error rate returns to
   baseline, then resume normal traffic.

---

### Scenario 4 — Ransomware Attack
**Impact:** Malicious encryption of data/volumes; potential lateral movement.
**Detection:** GuardDuty / EDR flags unusual file-encryption activity or mass
S3 object rewrites; anomalous IAM activity.
**Immediate response:** **Isolate all affected nodes** — cordon and network-
quarantine compromised workloads to halt spread.

**Recovery steps:**
1. **Isolate** — `kubectl cordon` affected nodes and apply a deny-all network
   policy; detach compromised instances from load balancers.
2. **Preserve evidence** — snapshot affected volumes for forensics before any
   remediation (do not power-off if memory capture is needed).
3. **Revoke credentials** — rotate all IAM keys, Vault tokens, and database
   passwords; disable suspected compromised principals.
4. **Activate incident response** — engage Security Lead, legal, and (if
   required) law enforcement; **do not pay the ransom**.
5. **Assess blast radius** — determine which data/secrets were accessed using
   CloudTrail and Vault audit logs.
6. **Rebuild from clean state** — provision fresh infrastructure via Terraform
   in an isolated account/VPC; never reuse potentially infected nodes.
7. **Restore data from immutable backups** — use a versioned/Object-Lock S3
   copy and an RDS snapshot predating the compromise.
8. **Redeploy applications** from known-good Git commits and re-scanned images.
9. **Harden** — patch the entry vector, tighten IAM/network policies, enable
   additional detective controls.
10. **Post-incident review** — full RCA, regulatory disclosure if applicable,
    and updated controls.

---

### Scenario 5 — DDoS Attack / Traffic Spike
**Impact:** Service degradation or unavailability due to volumetric or
application-layer flooding (or a legitimate traffic surge).
**Detection:** ALB CloudWatch metrics show abnormal request rate / connection
counts; latency and 5xx alerts fire.
**Response:** AWS Shield (Advanced) absorbs L3/L4, WAF rate-limits L7, and the
HPA scales out application pods.

**Recovery steps:**
1. **Confirm attack vs. organic spike** — inspect ALB metrics, source IP
   distribution, and request patterns.
2. **Engage AWS Shield Advanced** and the DDoS Response Team (DRT) for active
   mitigation.
3. **Tighten WAF rules** — enable/adjust rate-based rules, geo-blocking, and
   bot-control on the WAF Web ACL fronting the ALB.
4. **Verify HPA scale-out** — confirm backend (2→10) and frontend (2→8) pods
   are scaling; raise limits temporarily if saturated.
5. **Enable CDN/edge caching** (CloudFront) to shield origins from cacheable
   traffic.
6. **Monitor and de-escalate** — once traffic normalizes, relax temporary
   rules, scale back in, and document the event.

---

## 3. Backup Strategy

| Asset | Method | Frequency | Retention |
|-------|--------|-----------|-----------|
| **Database** | RDS automated backups + transaction logs (PITR) | Continuous, ~5-minute recovery granularity | 7 days; cross-region copy **daily** |
| **Application state / artifacts** | S3 with **versioning** enabled | On write | Versioned + lifecycle to Glacier |
| **Kubernetes configuration** | **Git repository is the source of truth** | On commit | Full history |
| **Secrets** | Vault with periodic **snapshots** | Daily snapshot | 30 days, encrypted off-cluster |
| **Container images** | ECR with immutable tags + scan-on-push | On build | Lifecycle policy |

Backups are encrypted with the project KMS key. Cross-region copies enable the
Scenario 1 regional failover within RPO.

---

## 4. DR Testing Schedule

| Cadence | Test | Goal |
|---------|------|------|
| **Monthly** | Database recovery drill (PITR into a scratch instance) | Validate RPO ≤ 5 min and DB runbook accuracy. |
| **Quarterly** | Full failover simulation to `us-west-2` | Validate RTO ≤ 15 min and Route 53 + replica promotion. |
| **Annually** | Complete disaster recovery test (game day) | End-to-end validation of all scenarios, roles, and comms. |

Each test produces a report capturing measured RTO/RPO, gaps found, and action
items. This document is updated after every test and quarterly review.

---

## 5. Communication Plan

| Audience | Channel | Trigger |
|----------|---------|---------|
| Internal responders | Incident bridge + `#incident` Slack | On disaster declaration |
| Leadership | Direct page + status updates every 30 min | Sev-1 declared |
| Customers | Public status page + email | Service impact confirmed |
| Regulators | Formal notification per jurisdiction SLAs | Data breach / prolonged outage |

---

*End of Disaster Recovery Plan v1.0.*
