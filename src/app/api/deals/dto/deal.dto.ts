import { ListQuery } from '@moss-api/shared/http';
import { DealStage } from './deal-stage.enum';

export interface DealOwner {
  id: string;
  name: string;
}

export interface DealCompany {
  id: string;
  name: string;
}

export interface DealLineItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Deal {
  id: string;
  name: string;
  company: DealCompany;
  owner: DealOwner;
  stage: DealStage;
  amount: number;
  currency: string;
  probability: number;
  priority: number;
  closeDate: string;
  lineItems: DealLineItem[];
  createdAt: string;
}

export interface DealDraft {
  name: string;
  companyId: string;
  ownerId: string;
  stage: DealStage;
  amount: number;
  closeDate: string;
}

export interface DealPatch {
  amount?: number;
  probability?: number;
  priority?: number;
  lineItems?: DealLineItem[];
}

export interface DealMove {
  stage: DealStage;
  beforeId: string | null;
  afterId: string | null;
}

export interface DealsBoardQuery {
  search: string;
  ownerId: string | null;
}

export interface DealsQuery extends ListQuery {
  ownerId: string | null;
}
