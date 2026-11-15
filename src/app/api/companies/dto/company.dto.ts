import { ListQuery } from '@moss-api/shared/http';
import { CompanyIndustry } from './company-industry.enum';
import { CompanySize } from './company-size.enum';

export interface CompanyOwner {
  id: string;
  name: string;
}

export interface CompanyOption {
  id: string;
  name: string;
}

export interface Company {
  id: string;
  name: string;
  industry: CompanyIndustry;
  size: CompanySize;
  employees: number;
  country: string;
  city: string;
  address: string;
  website: string;
  owner: CompanyOwner;
  annualRevenue: number;
  currency: string;
  billingEmail: string;
  taxId: string;
  paymentTermsDays: number;
  createdAt: string;
}

export interface CompanyDraft {
  industry: CompanyIndustry;
  size: CompanySize;
  website: string;
  country: string;
  city: string;
  address: string;
  billingEmail: string;
  taxId: string;
  paymentTermsDays: number;
}

export interface CompaniesQuery extends ListQuery {
  industry: CompanyIndustry | null;
  country: string | null;
}
