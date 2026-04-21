# Código para copiar (SIAJ PRO)

Este proyecto ya contiene el código completo base en:

- `apps/api` (NestJS + Prisma + JWT)
- `apps/web` (Next.js + Tailwind)

## Copiar rápido

1. Copia `.env.example` a `.env`.
2. Levanta Postgres con `docker compose up -d`.
3. Instala dependencias con `npm install`.
4. Ejecuta migraciones/seed:
   - `npm run db:migrate`
   - `npm run db:seed`
5. Arranca:
   - `npm run dev`

## Credenciales seed

- Email: `admin@siajpro.local`
- Password: `Siaj2026Secure!`
