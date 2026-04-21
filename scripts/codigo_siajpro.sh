#!/usr/bin/env bash
set -euo pipefail

# Script de bootstrap para copiar/pegar y crear base SIAJ PRO
# Uso:
#   bash scripts/codigo_siajpro.sh

mkdir -p apps/api/src/{auth,common,users,cases,resources,analytics,risk} apps/api/prisma apps/web/{app,components,lib}
mkdir -p apps/web/app/{login,dashboard,cases,cases/[id],resources,analytics,settings} docs

cat > .env.example <<'ENV'
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/siajpro"
API_PORT=4000
JWT_SECRET="change-me-super-secret"
JWT_EXPIRES_IN="8h"
NEXT_PUBLIC_API_URL="http://localhost:4000/api"
ENV

cat > docker-compose.yml <<'YML'
version: '3.9'
services:
  postgres:
    image: postgres:16
    container_name: siajpro-postgres
    restart: unless-stopped
    environment:
      POSTGRES_DB: siajpro
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
    volumes:
      - siaj_pg_data:/var/lib/postgresql/data
volumes:
  siaj_pg_data:
YML

echo "✅ Base inicial creada."
echo "Siguiente paso: copiar los archivos del repo (apps/api y apps/web) o clonar este proyecto completo."
