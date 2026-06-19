# ChronosGrid — Terraform (AWS)

Production infrastructure for ChronosGrid on AWS: VPC, EKS, RDS PostgreSQL,
ECR, S3 backups, KMS, and an ALB.

## Files
| File | Contents |
|------|----------|
| `versions.tf` | Terraform `>= 1.0`, providers `aws ~> 5.0`, `kubernetes ~> 2.0` |
| `variables.tf` | All input variables (region, cluster, DB, node scaling) |
| `main.tf` | VPC/subnets/IGW/NAT, SGs, IAM, EKS + node group, RDS, ECR, S3, KMS, ALB |
| `outputs.tf` | Cluster endpoint/name, RDS endpoint, ECR URLs, VPC ID, ALB DNS |
| `terraform.tfvars.example` | Sample variable values |

## One-time backend bootstrap
The S3 remote backend in `main.tf` requires the state bucket and lock table to
**exist before `terraform init`**. Create them once:

```bash
aws s3api create-bucket --bucket chronosgrid-terraform-state --region us-east-1
aws s3api put-bucket-versioning --bucket chronosgrid-terraform-state \
  --versioning-configuration Status=Enabled

aws dynamodb create-table \
  --table-name chronosgrid-terraform-locks \
  --attribute-definitions AttributeName=LockID,AttributeType=S \
  --key-schema AttributeName=LockID,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST --region us-east-1
```

> To try locally without S3, comment out the `backend "s3"` block in `main.tf`
> and Terraform will use local state.

## Usage
```bash
cd terraform
cp terraform.tfvars.example terraform.tfvars   # set db_password etc.
terraform init
terraform plan
terraform apply
```

Provide the DB password via env var instead of the file if you prefer:
```bash
export TF_VAR_db_password='...'
```

## After apply
```bash
aws eks update-kubeconfig --name chronosgrid-cluster --region us-east-1
kubectl get nodes
```

## Notes
- EKS worker nodes and RDS live in **private** subnets; only the ALB is public.
- RDS is `multi_az`, encrypted with the project KMS key, 7-day backups.
- RDS security group only accepts `5432` from the EKS security group.
- ECR has `scan_on_push` enabled; the S3 backup bucket is versioned + KMS-encrypted with public access blocked.
