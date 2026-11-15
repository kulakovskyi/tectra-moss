import { CompanyOwner } from './company.dto';

export interface CompanyNote {
  id: string;
  companyId: string;
  author: CompanyOwner;
  text: string;
  createdAt: string;
}

export interface CompanyNoteDraft {
  text: string;
}
