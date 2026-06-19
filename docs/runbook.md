# ChronosGrid — Operational Runbook

| | |
|---|---|
| **Document version** | 1.0 |
| **Last updated** | 2026-06-15 |
| **Audience** | SRE / On-call engineers |
| **Namespace** | `chronosgrid` (app), `monitoring`, `elk`, `vault` |

This runbook contains step-by-step operational procedures. Commands assume
`kubectl` is configured for the production EKS cluster
(`aws eks update-kubeconfig --name chronosgrid-cluster --region us-east-1`).

---

## 1. Check System Health

**Quick triage:**
```bash
# Overall workload status
kubectl get all -n chronosgrid

# Pods, restarts, and readiness
kubectl get pods -n chronosgrid -o wide

# Backend API health (via port-forward or the LoadBalancer host)
kubectl -n chronosgrid port-forward svc/backend 5000:5000 &
curl -s http://localhost:5000/api/health | jq .
```

**Expected:** all pods `Running` and `READY n/n`; `/api/health` returns
`{"status":"ok", ...}` with HTTP 200.

**Also check:**
- Prometheus targets: http://localhost:9090/targets (all `UP`).
- Grafana **ChronosGrid Operations** dashboard — error rate < 5%, latency
  nominal.
- Recent events: `kubectl get events -n chronosgrid --sort-by=.lastTimestamp`.

---

## 2. Scale Up Pods Manually

When you need more capacity than the HPA is currently providing (e.g. a known
upcoming spike):

```bash
# Scale the backend to 6 replicas
kubectl scale deployment/backend --replicas=6 -n chronosgrid

# Verify
kubectl get pods -n chronosgrid -l component=backend
kubectl rollout status deployment/backend -n chronosgrid
```

> The HPA may scale back down after load subsides. To hold a floor, raise
> `minReplicas` in `kubernetes/hpa.yaml` and re-apply:
> ```bash
> kubectl apply -f kubernetes/hpa.yaml
> ```

To temporarily disable autoscaling during an incident:
```bash
kubectl delete hpa backend-hpa -n chronosgrid   # re-apply hpa.yaml to restore
```

---

## 3. Rollback a Deployment

If a new release is unhealthy:

```bash
# Inspect rollout history
kubectl rollout history deployment/backend -n chronosgrid

# Roll back to the previous revision
kubectl rollout undo deployment/backend -n chronosgrid

# Or roll back to a specific revision
kubectl rollout undo deployment/backend --to-revision=4 -n chronosgrid

# Watch it recover
kubectl rollout status deployment/backend -n chronosgrid
```

Confirm health (Section 1) before closing the incident. Repeat for `frontend`
if needed.

---

## 4. Rotate the Database Password

1. **Generate a new password** and update it in Vault (source of truth):
   ```bash
   NEW_PW=$(openssl rand -base64 24)
   vault kv put secret/chronosgrid/database \
     username=admin password="$NEW_PW" host=<rds-endpoint> port=5432
   ```
2. **Apply the change on RDS:**
   ```bash
   aws rds modify-db-instance --db-instance-identifier chronosgrid-db \
     --master-user-password "$NEW_PW" --apply-immediately
   ```
3. **Update the Kubernetes secret** (if not using the Vault agent injector):
   ```bash
   kubectl create secret generic chronosgrid-secret -n chronosgrid \
     --from-literal=DB_USER=admin \
     --from-literal=DB_PASSWORD="$NEW_PW" \
     --dry-run=client -o yaml | kubectl apply -f -
   ```
4. **Roll the backend** to pick up the new credential:
   ```bash
   kubectl rollout restart deployment/backend -n chronosgrid
   kubectl rollout status deployment/backend -n chronosgrid
   ```
5. **Verify** `/api/health` reports `database: connected`.

> Do this during a maintenance window. RDS applies the change with a brief
> connection blip; the backend's graceful degradation cushions in-flight reads.

---

## 5. Check Logs in Kibana

1. **Open Kibana:**
   ```bash
   kubectl -n elk port-forward svc/kibana 5601:5601
   ```
   Browse to http://localhost:5601.
2. **Discover** → select the `chronosgrid-logs-*` index pattern.
3. **Filter** with KQL, e.g.:
   - All errors: `level:ERROR or status_code >= 500`
   - One pod: `pod_name:"backend-xxxxx"`
   - One service: `service:"chronosgrid" and level:ERROR`
4. Use the saved **“All error logs”** search and the **ChronosGrid Operations
   Log Dashboard** for at-a-glance triage.

**From the CLI (fast path):**
```bash
kubectl logs -n chronosgrid -l component=backend --tail=200 -f
kubectl logs -n chronosgrid <pod> --previous     # logs from a crashed container
```

---

## 6. Silence an Alert (Grafana / Alertmanager)

To suppress a known/expected alert during maintenance:

**Via Grafana UI:** Alerting → **Silences** → **New Silence** → add matchers
(e.g. `alertname=HighCPU`, `namespace=chronosgrid`) → set a duration and comment
→ **Create**.

**Via Alertmanager CLI:**
```bash
amtool silence add alertname="HighCPU" namespace="chronosgrid" \
  --duration="2h" --comment="Planned load test" --author="$USER"

# List / expire silences
amtool silence query
amtool silence expire <silence-id>
```

> Always include a comment and an owner, and prefer the shortest duration that
> covers the work. Remove the silence as soon as the activity completes.

---

## 7. On-Call Escalation Procedure

| Level | Who | When | Channel |
|-------|-----|------|---------|
| **L1** | Primary SRE on-call | First responder for all pages | PagerDuty / `#oncall` |
| **L2** | Secondary SRE | L1 no ack in **15 min**, or needs help | PagerDuty escalation |
| **L3** | Service/Domain owner (Backend, DB, Platform) | Deep service-specific issue | Direct page |
| **L4** | Engineering Manager / Incident Commander | Sev-1, customer impact, multi-team | Incident bridge |
| **Security** | Security Lead | Any suspected breach (ransomware, intrusion) | `#security-incident` |

**Escalation flow:**
1. **Acknowledge** the page within 5 minutes.
2. **Assess severity** (Sev-1 customer-impacting → declare incident immediately).
3. **Mitigate** using this runbook; capture actions in the incident channel.
4. **Escalate** per the table if unresolved within the time box or out of scope.
5. **Communicate** status every 30 minutes for Sev-1 (see DR plan comms table).
6. **Resolve & document** — confirm health, close the incident, schedule a
   blameless post-mortem within 48 hours.

**Severity guide:**
| Sev | Definition | Example |
|-----|------------|---------|
| **Sev-1** | Full outage / data loss / security breach | API down, DB corruption, ransomware |
| **Sev-2** | Major degradation, no full outage | Elevated error rate, one AZ impaired |
| **Sev-3** | Minor / single-component issue | One crash-looping pod, non-critical alert |

---

## Related Documents
- [Architecture](architecture.md)
- [Disaster Recovery Plan](disaster-recovery.md)
- [Jenkins Setup](jenkins-setup.md)

*End of Runbook v1.0.*
