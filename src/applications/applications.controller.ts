import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import type { CreateApplicationDto } from './applications.service';
import { ApplicationsService } from './applications.service';

@Controller('applications')
export class ApplicationsController {
  constructor(private readonly applicationsService: ApplicationsService) {}

  @Post()
  create(@Body() dto: CreateApplicationDto) {
    return this.applicationsService.create(dto);
  }

  @Get()
  list() {
    return this.applicationsService.list();
  }

  @Get('pending')
  pending() {
    return this.applicationsService.listPending();
  }

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.applicationsService.getById(id);
  }

  @Patch(':id/approve')
  approve(@Param('id') id: string) {
    return this.applicationsService.approve(id);
  }

  @Patch(':id/reject')
  reject(@Param('id') id: string) {
    return this.applicationsService.reject(id);
  }
}
