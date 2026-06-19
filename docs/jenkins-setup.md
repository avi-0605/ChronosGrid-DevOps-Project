# Jenkins Setup Guide — ChronosGrid CI/CD

Step-by-step configuration of Jenkins for the ChronosGrid pipeline after the
controller is installed (see `jenkins/jenkins-deployment.yaml`).

---

## 1. Install Jenkins

### On Kubernetes (recommended)
```bash
kubectl apply -f jenkins/jenkins-deployment.yaml
kubectl get svc jenkins -n jenkins   # note the EXTERNAL-IP / hostname
```

Get the initial admin password:
```bash
kubectl exec -n jenkins deploy/jenkins -- \
  cat /var/jenkins_home/secrets/initialAdminPassword
```

Open `http://<EXTERNAL-IP>:8080`, paste the password, and choose
**Install suggested plugins**.

---

## 2. Install required plugins

Go to **Manage Jenkins → Plugins → Available** and install everything listed in
[`jenkins/plugins.txt`](../jenkins/plugins.txt):

`git`, `docker-workflow`, `kubernetes`, `aws-credentials`, `pipeline-aws`,
`slack`, `workflow-aggregator`, `blueocean`, `junit`, `cobertura`,
`ansicolor`, `timestamper`, `credentials-binding`.

Or, with the CLI inside the container:
```bash
kubectl exec -n jenkins deploy/jenkins -- \
  jenkins-plugin-cli --plugin-file /dev/stdin < jenkins/plugins.txt
```
Restart Jenkins after installation.

---

## 3. Add AWS credentials

The pipeline authenticates to ECR and EKS using an AWS credential with ID
**`aws-credentials`**.

1. **Manage Jenkins → Credentials → System → Global credentials → Add Credentials**.
2. **Kind:** *AWS Credentials* (provided by the `aws-credentials` plugin).
3. **ID:** `aws-credentials` (must match the Jenkinsfile exactly).
4. Enter the **Access Key ID** and **Secret Access Key** of an IAM user/role with
   permissions for `ecr:*` (push/pull) and `eks:DescribeCluster` +
   `kubectl` access to the cluster.
5. Save.

> Best practice: attach an IAM role to the Jenkins node via IRSA instead of
> long-lived keys. Map that role in the EKS `aws-auth` ConfigMap so `kubectl`
> works:
> ```bash
> kubectl edit configmap aws-auth -n kube-system
> ```

### DockerHub credentials
Add a second credential of kind **Username with password**, ID
**`dockerhub-credentials`**, for pulling base images without rate limits.

---

## 4. Create the pipeline job

1. **New Item → Pipeline** (name it `chronosgrid`).
2. Under **Pipeline**, choose **Pipeline script from SCM**.
3. **SCM:** Git → repository URL → branch `*/main`.
4. **Script Path:** `jenkins/Jenkinsfile`.
5. Save.

---

## 5. Add a GitHub webhook (automatic builds)

1. In Jenkins job config, enable **Build Triggers → GitHub hook trigger for
   GITScm polling**.
2. In your GitHub repo: **Settings → Webhooks → Add webhook**.
   - **Payload URL:** `http://<JENKINS-URL>:8080/github-webhook/`
   - **Content type:** `application/json`
   - **Events:** *Just the push event*.
3. Save. Pushes to `main` now trigger the pipeline automatically.

---

## 6. Add Slack integration

1. In Slack: create an app / incoming webhook or install the **Jenkins CI** app,
   and create a Bot token. Note the **workspace** and **channel**
   (`#chronosgrid-deployments`).
2. In Jenkins: **Manage Jenkins → System → Slack**.
   - **Workspace:** your Slack workspace subdomain.
   - **Credential:** add a *Secret text* credential containing the Slack token.
   - **Default channel:** `#chronosgrid-deployments`.
   - Click **Test Connection**.
3. The Jenkinsfile `post { success / failure }` blocks call `slackSend` and will
   post green/red build notifications.

---

## 7. Verify

Run the job manually (**Build Now**) and watch it in **Blue Ocean**. A healthy
run progresses: Checkout → Code Quality → Unit Tests → Build → Trivy Scan →
Push to ECR → Deploy → Smoke Test → Slack notify.

### Troubleshooting
| Symptom | Fix |
|---------|-----|
| `docker: command not found` | Mount the Docker socket or use a Docker-in-Docker agent. |
| `trivy: not found` | Install Trivy on the agent or run it as a container. |
| `kubectl` auth errors | Map the Jenkins IAM role in `aws-auth`; check `update-kubeconfig`. |
| ECR `denied` on push | IAM user lacks `ecr:PutImage`/`GetAuthorizationToken`. |
| Slack messages missing | Re-check token credential + channel; run **Test Connection**. |
