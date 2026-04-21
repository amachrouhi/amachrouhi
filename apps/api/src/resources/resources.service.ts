import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';

@Injectable()
export class ResourcesService {
  constructor(private prisma: PrismaService) {}

  list() {
    return this.prisma.resource.findMany({ where: { isActive: true }, orderBy: [{ referralPriority: 'asc' }, { slotsAvailable: 'desc' }] });
  }

  suggest(caseId: string) {
    return this.prisma.caseResourceMatch.findMany({ where: { caseId }, include: { resource: true }, orderBy: { score: 'desc' } });
  }
}
