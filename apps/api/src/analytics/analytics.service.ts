import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async dashboard() {
    const [activeCases, criticalCases, pendingFollowups, resources] = await Promise.all([
      this.prisma.youthCase.count({ where: { status: { in: ['OPEN', 'FOLLOW_UP', 'URGENT'] }, deletedAt: null } }),
      this.prisma.riskScore.count({ where: { overallLevel: { in: ['HIGH', 'CRITICAL'] } } }),
      this.prisma.alert.count({ where: { resolved: false } }),
      this.prisma.resource.count({ where: { isActive: true } }),
    ]);

    const riskDistribution = await this.prisma.riskScore.groupBy({ by: ['overallLevel'], _count: true });

    return { activeCases, criticalCases, pendingFollowups, resources, riskDistribution };
  }
}
