import { TxPillTone } from '@tectra-ng/ui/pill';
import { TxTableColumn } from '@tectra-ng/ui/table';
import { CompanySize } from '@moss-api/companies';
import { ContactsQuery } from '@moss-api/contacts';
import { DealStage } from '@moss-api/deals';
import { CompanyDetailTab } from '../types/company-detail-tab.enum';
import { CompanyFactSection } from '../types/company-fact-section.enum';

export const COMPANY_DETAIL_TABS: readonly CompanyDetailTab[] = [
  CompanyDetailTab.Overview,
  CompanyDetailTab.Contacts,
  CompanyDetailTab.Deals,
  CompanyDetailTab.Notes,
];

export const COMPANY_FACT_SECTIONS: readonly CompanyFactSection[] = [
  CompanyFactSection.Address,
  CompanyFactSection.Profile,
  CompanyFactSection.Website,
  CompanyFactSection.Billing,
];

export const COMPANY_SIZES: readonly CompanySize[] = Object.values(CompanySize);

export const COMPANY_CONTACTS_QUERY: Omit<ContactsQuery, 'search'> = {
  page: 1,
  limit: 50,
  sortField: 'name',
  sortOrder: 'asc',
  status: [],
  ownerId: null,
};

export const COMPANY_CLOSED_STAGES: readonly DealStage[] = [DealStage.Won, DealStage.Lost];

export const COMPANY_DEAL_STAGE_TONES: Record<DealStage, TxPillTone> = {
  [DealStage.Lead]: 'neutral',
  [DealStage.Qualified]: 'help',
  [DealStage.Proposal]: 'info',
  [DealStage.Negotiation]: 'warn',
  [DealStage.Won]: 'success',
  [DealStage.Lost]: 'danger',
};

export const COMPANY_CONTACT_COLUMNS: readonly TxTableColumn[] = [
  { field: 'name', cardTitle: true, minWidth: '14rem' },
  { field: 'jobTitle', minWidth: '10rem' },
  { field: 'email', minWidth: '12rem', hideInCard: true },
];

export const COMPANY_DEAL_COLUMNS: readonly TxTableColumn[] = [
  { field: 'name', cardTitle: true, minWidth: '12rem' },
  { field: 'stage', width: '9rem' },
  { field: 'amount', width: '9rem', align: 'end' },
  { field: 'closeDate', width: '9rem' },
];

export const COMPANY_DETAIL_SKELETON_ROWS: readonly number[] = [1, 2, 3, 4];

export const COMPANY_AVATAR_LIMIT = 5;

export const COMPANY_PAYMENT_TERMS_MAX = 120;

export const COMPANY_MONEY_FORMAT: Intl.NumberFormatOptions = {
  style: 'currency',
  currency: 'USD',
  currencyDisplay: 'narrowSymbol',
  notation: 'compact',
  maximumFractionDigits: 1,
};
