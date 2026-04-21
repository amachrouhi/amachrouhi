# Despliegue SIAJ PRO

## Requisitos
- Node.js 20+
- PostgreSQL 16+
- Docker (opcional)

## Variables de entorno
Configurar según `.env.example`.

## Flujo
1. `npm ci`
2. `npm run build`
3. `npm run db:migrate`
4. `npm run db:seed` (solo entorno inicial)
5. Ejecutar `apps/api` y `apps/web` con process manager (pm2/systemd/k8s)

## Seguridad recomendada
- TLS obligatorio
- Rotación de `JWT_SECRET`
- Backups cifrados diarios PostgreSQL
- Política de mínimo privilegio por rol
- Registro de auditoría y retención legal
- Revisión de sesgos y validación humana de recomendaciones
