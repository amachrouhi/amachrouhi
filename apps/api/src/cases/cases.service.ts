import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { buildRisk } from '../risk/risk.engine';

@Injectable()
export class CasesService {
  constructor(private prisma: PrismaService) {}

  list(query?: string) {
    return this.prisma.youthCase.findMany({
      where: {
        deletedAt: null,
        OR: query
          ? [
              { firstName: { contains: query, mode: 'insensitive' } },
              { lastName: { contains: query, mode: 'insensitive' } },
              { caseCode: { contains: query, mode: 'insensitive' } },
              { nie: { contains: query, mode: 'insensitive' } },
            ]
          : undefined,
      },
      include: { riskScores: { take: 1, orderBy: { createdAt: 'desc' } }, assignedProfessional: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  create(data: any) {
    return this.prisma.youthCase.create({ data });
  }

  findById(id: string) {
    return this.prisma.youthCase.findUnique({
      where: { id },
      include: {
        assessments: {
          include: {
            legalDimension: true,
            housingDimension: true,
            healthDimension: true,
            competenciesDimension: true,
            educationEmploymentDimension: true,
          },
          orderBy: { assessmentDate: 'desc' },
        },
        riskScores: { orderBy: { createdAt: 'desc' } },
        followUps: { orderBy: { createdAt: 'desc' } },
        resourceMatches: { include: { resource: true } },
      },
    });
  }

  async evaluate(caseId: string, payload: any, professionalId: string) {
    const assessment = await this.prisma.caseAssessment.create({
      data: {
        caseId,
        professionalId,
        overallNotes: payload.overallNotes,
        legalDimension: { create: payload.legalDimension },
        housingDimension: { create: payload.housingDimension },
        healthDimension: { create: payload.healthDimension },
        competenciesDimension: { create: payload.competenciesDimension },
        educationEmploymentDimension: { create: payload.educationEmploymentDimension },
      },
      include: {
        legalDimension: true,
        housingDimension: true,
        healthDimension: true,
        competenciesDimension: true,
        educationEmploymentDimension: true,
      },
    });

    const risk = buildRisk(payload.riskInput);
    const riskScore = await this.prisma.riskScore.create({ data: { caseId, assessmentId: assessment.id, ...risk } });

    return { assessment, riskScore };
  }
}
