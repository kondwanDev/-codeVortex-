import { Injectable } from '@nestjs/common';
import { DocumentType } from '../common/enums';

export interface UploadDocumentDto {
  applicationId: string;
  documentType: DocumentType;
  filePath: string;
}

export interface DocumentRecord {
  id: string;
  applicationId: string;
  documentType: DocumentType;
  filePath: string;
}

@Injectable()
export class DocumentsService {
  private readonly documents = new Map<string, DocumentRecord>();

  upload(dto: UploadDocumentDto): DocumentRecord {
    const documentRecord: DocumentRecord = {
      id: `doc-${Date.now()}`,
      applicationId: dto.applicationId,
      documentType: dto.documentType,
      filePath: dto.filePath,
    };

    this.documents.set(documentRecord.id, documentRecord);
    return documentRecord;
  }

  listByApplicationId(applicationId: string): DocumentRecord[] {
    return Array.from(this.documents.values()).filter((document) => document.applicationId === applicationId);
  }
}
