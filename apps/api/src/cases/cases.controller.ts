import { Body, Controller, Get, Param, Post, Query, Req, UseGuards } from '@nestjs/common';
import { IsDateString, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CasesService } from './cases.service';

class CreateCaseDto {
  @IsString()
  @IsNotEmpty()
  caseCode: string;
  @IsString()
  firstName: string;
  @IsString()
  lastName: string;
  @IsDateString()
  birthDate: string;
  @IsOptional()
  @IsString()
  nie?: string;
}

@Controller('cases')
@UseGuards(JwtAuthGuard)
export class CasesController {
  constructor(private readonly casesService: CasesService) {}

  @Get()
  list(@Query('q') q?: string) {
    return this.casesService.list(q);
  }

  @Post()
  create(@Body() dto: CreateCaseDto) {
    return this.casesService.create({ ...dto, birthDate: new Date(dto.birthDate) });
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.casesService.findById(id);
  }

  @Post(':id/evaluate')
  evaluate(@Param('id') id: string, @Req() req: any, @Body() payload: any) {
    return this.casesService.evaluate(id, payload, req.user.userId);
  }
}
