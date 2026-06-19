#!/usr/bin/env bash
# =============================================================================
# ChronosGrid — Local setup automation
# Checks prerequisites, prepares env files, installs deps, and starts the stack.
# =============================================================================
set -euo pipefail

# Resolve repo root (this script lives in scripts/).
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
cd "${ROOT_DIR}"

GREEN='\033[0;32m'; RED='\033[0;31m'; YELLOW='\033[1;33m'; NC='\033[0m'
info()  { echo -e "${GREEN}==>${NC} $1"; }
warn()  { echo -e "${YELLOW}!!${NC} $1"; }
fail()  { echo -e "${RED}xx${NC} $1"; exit 1; }

# ---------------------------------------------------------------------------
# 1. Check prerequisites.
# ---------------------------------------------------------------------------
info "Checking prerequisites..."

command -v node >/dev/null 2>&1 || fail "Node.js is not installed (need >= 18). https://nodejs.org"
NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]')"
[ "${NODE_MAJOR}" -ge 18 ] || warn "Node.js ${NODE_MAJOR} detected; v18+ recommended."
info "Node.js $(node -v) found."

command -v docker >/dev/null 2>&1 || fail "Docker is not installed. https://docs.docker.com/get-docker"
info "Docker $(docker --version | awk '{print $3}' | tr -d ',') found."

# docker compose (v2 plugin) or docker-compose (v1).
if docker compose version >/dev/null 2>&1; then
  COMPOSE="docker compose"
elif command -v docker-compose >/dev/null 2>&1; then
  COMPOSE="docker-compose"
else
  fail "Docker Compose is not installed."
fi
info "Using '${COMPOSE}'."

# ---------------------------------------------------------------------------
# 2. Prepare environment files.
# ---------------------------------------------------------------------------
if [ ! -f .env ]; then
  if [ -f .env.example ]; then
    cp .env.example .env
    info "Created .env from .env.example."
  else
    warn ".env.example not found at repo root; skipping."
  fi
else
  info ".env already exists; leaving it untouched."
fi

[ -f backend/.env ]  || { [ -f backend/.env.example ]  && cp backend/.env.example  backend/.env  && info "Created backend/.env."; }
[ -f frontend/.env ] || { [ -f frontend/.env.example ] && cp frontend/.env.example frontend/.env && info "Created frontend/.env."; }

# ---------------------------------------------------------------------------
# 3. Install Node dependencies.
# ---------------------------------------------------------------------------
info "Installing backend dependencies..."
( cd backend && npm install )

info "Installing frontend dependencies..."
( cd frontend && npm install )

# ---------------------------------------------------------------------------
# 4. Build and start the stack.
# ---------------------------------------------------------------------------
info "Building and starting containers (this may take a few minutes)..."
${COMPOSE} up --build -d

# ---------------------------------------------------------------------------
# 5. Success message.
# ---------------------------------------------------------------------------
echo
info "ChronosGrid is starting up!"
echo -e "  ${GREEN}Frontend:${NC}  http://localhost"
echo -e "  ${GREEN}Backend:${NC}   http://localhost:5000/api/health"
echo -e "  ${GREEN}pgAdmin:${NC}   http://localhost:5050"
echo
echo "  Seed sample data:  ${COMPOSE} exec backend npm run seed"
echo "  View logs:         ${COMPOSE} logs -f"
echo "  Stop the stack:    ${COMPOSE} down"
