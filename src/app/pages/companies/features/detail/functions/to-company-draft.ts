import { Company, CompanyDraft } from '@moss-api/companies';

export function toCompanyDraft(company: Company): CompanyDraft {
  return {
    industry: company.industry,
    size: company.size,
    website: company.website,
    country: company.country,
    city: company.city,
    address: company.address,
    billingEmail: company.billingEmail,
    taxId: company.taxId,
    paymentTermsDays: company.paymentTermsDays,
  };
}
