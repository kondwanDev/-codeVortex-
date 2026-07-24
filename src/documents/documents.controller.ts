import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import type { UploadDocumentDto } from './documents.service';
import { DocumentsService } from './documents.service';

@Controller('documents')
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Post('upload')
  upload(@Body() dto: UploadDocumentDto) {
    return this.documentsService.upload(dto);
  }

  @Get('customer/:id')
  listByApplication(@Param('id') applicationId: string) {
    return this.documentsService.listByApplicationId(applicationId);
  }
}
