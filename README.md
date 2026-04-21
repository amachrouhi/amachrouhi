# SIAJ PRO / SIAJ2026
## Sistema Inteligente de Análisis Juvenil

Plataforma web full-stack para intervención socioeducativa con jóvenes en situación de vulnerabilidad (tutelados, extutelados, migrantes solos, riesgo de exclusión y emancipación), diseñada para uso profesional por administración pública y entidades sociales de Lleida/Cataluña.

> **Marco ético**: la plataforma ofrece orientación técnica de apoyo. No sustituye la decisión profesional ni emite diagnóstico clínico.

## 1) Arquitectura general

- **Monorepo con workspaces npm**.
- **Frontend**: Next.js + TypeScript + Tailwind (dashboard institucional, UX profesional).
- **Backend**: NestJS + REST API + validación + JWT.
- **Base de datos**: PostgreSQL + Prisma ORM.
- **Seguridad**: autenticación, hash de contraseña, control de acceso por roles, trazabilidad.
- **Operación**: Docker Compose (PostgreSQL), variables de entorno y seed inicial.

## 2) Mapa de módulos

1. Autenticación y sesión segura.
2. Dashboard principal (KPIs + alertas).
3. Gestión de usuarios/roles/permisos.
4. Gestión de expedientes.
5. Valoración social por 5 dimensiones.
6. Motor de análisis de vulnerabilidad (global + subíndices).
7. Derivación de recursos territoriales.
8. Informes profesionales (estructura preparada).
9. Seguimiento longitudinal.
10. Analítica territorial agregada.

## 3) Estructura de carpetas

```text
apps/
  api/
    prisma/
      schema.prisma
      seed.ts
    src/
      auth/
      analytics/
      cases/
      resources/
      users/
      risk/
      common/
  web/
    app/
      login/
      dashboard/
      cases/
      resources/
      analytics/
      settings/
    components/
    lib/
docs/
  DEPLOY.md
```


## Código para copiar y pegar

Si quieres **copiar código directamente**, usa este script:

```bash
bash scripts/codigo_siajpro.sh
```

Después copia estos bloques principales según necesidad:
- Backend completo: `apps/api/`
- Frontend completo: `apps/web/`
- Modelo de datos: `apps/api/prisma/schema.prisma`
- Seed inicial: `apps/api/prisma/seed.ts`

## 4) Instalación rápida

```bash
cp .env.example .env
npm install
docker compose up -d
npm run db:migrate
npm run db:seed
npm run dev
```

- API: `http://localhost:4000/api`
- Web: `http://localhost:3000`
- Usuario seed: `admin@siajpro.local` / `Siaj2026Secure!`

## 5) Modelo de datos (resumen)

Incluye tablas solicitadas: users, roles, permissions, youth_cases, case_assessments, legal_dimension, housing_dimension, health_dimension, competencies_dimension, education_employment_dimension, risk_scores, resources, case_resource_matches, reports, follow_ups, notes, attachments, audit_logs, alerts, organizations, territories.

Con claves foráneas, timestamps, soft delete (`deletedAt`) e histórico operacional vía `AuditLog`.

## 6) Endpoints principales

- `POST /api/auth/login`
- `GET /api/users`
- `GET /api/cases?q=`
- `POST /api/cases`
- `GET /api/cases/:id`
- `POST /api/cases/:id/evaluate`
- `GET /api/resources`
- `GET /api/resources/suggest/:caseId`
- `GET /api/analytics/dashboard`

## 7) Motor de riesgo

Motor configurable basado en 5 subíndices:
- Legal
- Residencial/económico
- Salud
- Educativo-laboral
- Social

Genera:
- score global
- nivel (LOW/MEDIUM/HIGH/CRITICAL)
- factores de riesgo/protección
- explicación ética obligatoria

## 8) Producción y despliegue

Ver `docs/DEPLOY.md`.

## 9) Roadmap recomendado

- Multi-tenant completo por entidad.
- Gestión documental con almacenamiento cifrado.
- Exportación PDF/DOCX real con plantillas institucionales.
- Firma digital integrada.
- Centro de tareas, notificaciones y recordatorios avanzados.
- Paneles de analítica avanzada (series temporales, mapas, cohortes).
- Motor IA explicativo con control de sesgos.
