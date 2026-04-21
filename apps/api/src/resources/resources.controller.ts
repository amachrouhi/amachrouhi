import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ResourcesService } from './resources.service';

@Controller('resources')
@UseGuards(JwtAuthGuard)
export class ResourcesController {
  constructor(private readonly resourcesService: ResourcesService) {}

  @Get()
  list() {
    return this.resourcesService.list();
  }

  @Get('suggest/:caseId')
  suggest(@Param('caseId') caseId: string) {
    return this.resourcesService.suggest(caseId);
  }
}
