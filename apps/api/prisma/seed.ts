import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const permissions = [
    'cases.view','cases.create','cases.edit','cases.delete','reports.generate','analytics.view','resources.manage','users.manage',
  ];

  for (const key of permissions) {
    await prisma.permission.upsert({ where: { key }, update: {}, create: { key } });
  }

  const adminRole = await prisma.role.upsert({ where: { name: 'admin' }, update: {}, create: { name: 'admin', description: 'Administración global' } });

  const allPerms = await prisma.permission.findMany();
  for (const p of allPerms) {
    await prisma.rolePermission.upsert({
      where: { roleId_permissionId: { roleId: adminRole.id, permissionId: p.id } },
      update: {},
      create: { roleId: adminRole.id, permissionId: p.id },
    });
  }

  const lleida = await prisma.territory.upsert({ where: { id: 'territory_lleida' }, update: {}, create: { id: 'territory_lleida', name: 'Lleida', province: 'Lleida' } });

  const org = await prisma.organization.upsert({
    where: { code: 'SIAJ-LLEIDA' },
    update: {},
    create: { name: 'SIAJ Lleida', code: 'SIAJ-LLEIDA', territoryId: lleida.id },
  });

  const passwordHash = await bcrypt.hash('Siaj2026Secure!', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@siajpro.local' },
    update: {},
    create: { email: 'admin@siajpro.local', fullName: 'Admin SIAJ', passwordHash, roleId: adminRole.id, organizationId: org.id },
  });

  const youthCase = await prisma.youthCase.upsert({
    where: { caseCode: 'EXP-2026-0001' },
    update: {},
    create: {
      caseCode: 'EXP-2026-0001',
      firstName: 'Youssef',
      lastName: 'A.',
      birthDate: new Date('2007-07-11'),
      gender: 'Masculino',
      nationality: 'Marroquí',
      status: 'FOLLOW_UP',
      territoryId: lleida.id,
      organizationId: org.id,
      assignedProfessionalId: admin.id,
      intakeSummary: 'Joven extutelado en proceso de emancipación con necesidades habitacionales y laborales.',
      confidentialityBasis: 'Interés público y atención socioeducativa',
      tags: ['extutelado', 'emancipación', 'empleabilidad'],
    },
  });

  const piso = await prisma.resource.upsert({
    where: { id: 'res_piso_asistido' },
    update: {},
    create: {
      id: 'res_piso_asistido',
      name: 'Piso Asistido Ponent',
      type: 'Pisos asistidos',
      description: 'Recurso residencial con acompañamiento educativo intensivo.',
      requirements: '18-21 años, plan educativo activo',
      minAge: 18,
      maxAge: 21,
      requiresNie: false,
      slotsAvailable: 3,
      referralPriority: 1,
      territoryId: lleida.id,
      organizationId: org.id,
      contact: 'coordinacion@ponent.org',
    },
  });

  await prisma.caseResourceMatch.create({
    data: {
      caseId: youthCase.id,
      resourceId: piso.id,
      score: 89,
      rationale: 'Alta compatibilidad por edad, itinerario de emancipación y necesidad residencial.',
      createdById: admin.id,
    },
  });

  console.log('✅ Seed completado');
}

main().finally(async () => prisma.$disconnect());
