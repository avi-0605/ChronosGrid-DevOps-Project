# =============================================================================
# HashiCorp Vault server configuration for ChronosGrid
# =============================================================================

# Persistent storage backend.
# `file` keeps Vault simple and self-contained; for HA use `raft` or Consul.
storage "file" {
  path = "/vault/data"
}

# API / UI listener.
listener "tcp" {
  address = "0.0.0.0:8200"

  # TLS is disabled here for local/dev simplicity. In production, terminate
  # TLS by providing tls_cert_file / tls_key_file and set tls_disable = 0.
  tls_disable = 1
}

# Enable the web UI at http://<host>:8200/ui.
ui = true

# Advertise address other nodes/clients use to reach this Vault.
api_addr = "http://0.0.0.0:8200"

# Disable mlock when running in containers without IPC_LOCK capability.
disable_mlock = true

# ---------------------------------------------------------------------------
# Seal configuration
# ---------------------------------------------------------------------------
# Default (Shamir) seal: Vault is unsealed with the unseal keys produced by
# `vault operator init` (handled in vault-setup.sh).
#
# For production, prefer auto-unseal with a cloud KMS so pods can restart
# without manual unsealing, e.g.:
#
# seal "awskms" {
#   region     = "us-east-1"
#   kms_key_id = "alias/chronosgrid"
# }
