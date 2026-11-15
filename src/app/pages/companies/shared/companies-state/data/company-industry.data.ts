import { TxIconName } from '@tectra-ng/icons';
import { CompanyIndustry } from '@moss-api/companies';

export const COMPANY_INDUSTRIES: readonly CompanyIndustry[] = Object.values(CompanyIndustry);

export const COMPANY_INDUSTRY_ICONS: Record<CompanyIndustry, TxIconName> = {
  [CompanyIndustry.Software]: 'code',
  [CompanyIndustry.Logistics]: 'truck',
  [CompanyIndustry.Healthcare]: 'heart',
  [CompanyIndustry.Manufacturing]: 'wrench',
  [CompanyIndustry.Retail]: 'shopping-cart',
  [CompanyIndustry.Media]: 'megaphone',
  [CompanyIndustry.Finance]: 'building-columns',
  [CompanyIndustry.Food]: 'shop',
};
