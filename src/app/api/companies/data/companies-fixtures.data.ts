import { MS_IN_DAY, MS_IN_HOUR } from '@tectra-ng/utils/date';
import { Company, CompanyOwner } from '../dto/company.dto';
import { CompanyIndustry } from '../dto/company-industry.enum';
import { CompanyNote } from '../dto/company-note.dto';
import { CompanySize } from '../dto/company-size.enum';
import { COMPANY_DIRECTORY } from './company-directory.data';

export const COMPANIES_FIXTURE_NOW = Date.parse('2026-11-12T16:00:00.000Z');

export const COMPANY_OWNERS: readonly CompanyOwner[] = [
  { id: 'user-1', name: 'Olivia Hart' },
  { id: 'user-2', name: 'Daniel Reyes' },
  { id: 'user-3', name: 'Priya Nair' },
  { id: 'user-4', name: 'Tom Becker' },
];

const SEEDS: readonly [CompanyIndustry, CompanySize, string, string, string][] = [
  [CompanyIndustry.Manufacturing, CompanySize.Enterprise, 'US', 'Chicago', '410 W Erie St'],
  [CompanyIndustry.Software, CompanySize.Medium, 'GB', 'Manchester', '22 Ancoats Lane'],
  [CompanyIndustry.Finance, CompanySize.Large, 'US', 'New York', '88 Pine Street'],
  [CompanyIndustry.Software, CompanySize.Medium, 'US', 'Austin', '1200 Barton Springs Rd'],
  [CompanyIndustry.Healthcare, CompanySize.Large, 'DE', 'Berlin', 'Friedrichstraße 61'],
  [CompanyIndustry.Media, CompanySize.Small, 'NL', 'Amsterdam', 'Keizersgracht 312'],
  [CompanyIndustry.Food, CompanySize.Medium, 'IE', 'Dublin', '14 Grafton Street'],
  [CompanyIndustry.Retail, CompanySize.Small, 'CA', 'Vancouver', '901 Hamilton St'],
  [CompanyIndustry.Logistics, CompanySize.Large, 'PL', 'Gdańsk', 'ul. Długa 45'],
  [CompanyIndustry.Healthcare, CompanySize.Micro, 'SE', 'Malmö', 'Stortorget 9'],
  [CompanyIndustry.Retail, CompanySize.Small, 'DK', 'Copenhagen', 'Nørrebrogade 70'],
  [CompanyIndustry.Media, CompanySize.Medium, 'GB', 'Bristol', '5 Harbourside'],
  [CompanyIndustry.Healthcare, CompanySize.Medium, 'AU', 'Sydney', '120 Harbour St'],
  [CompanyIndustry.Manufacturing, CompanySize.Medium, 'JP', 'Osaka', '2-4 Umeda, Kita-ku'],
  [CompanyIndustry.Software, CompanySize.Small, 'UA', 'Lviv', 'vul. Shevchenka 17'],
  [CompanyIndustry.Media, CompanySize.Micro, 'PT', 'Porto', 'Rua das Flores 88'],
  [CompanyIndustry.Manufacturing, CompanySize.Large, 'CA', 'Calgary', '333 7 Ave SW'],
  [CompanyIndustry.Logistics, CompanySize.Enterprise, 'FR', 'Toulouse', '12 Allée Jean Jaurès'],
  [CompanyIndustry.Software, CompanySize.Medium, 'NO', 'Bergen', 'Bryggen 21'],
  [CompanyIndustry.Finance, CompanySize.Small, 'US', 'Boston', '75 State Street'],
  [CompanyIndustry.Manufacturing, CompanySize.Enterprise, 'AU', 'Perth', '240 St Georges Tce'],
  [CompanyIndustry.Retail, CompanySize.Medium, 'ES', 'Valencia', 'Carrer de Colón 34'],
  [CompanyIndustry.Software, CompanySize.Medium, 'UA', 'Kyiv', 'vul. Khreshchatyk 22'],
  [CompanyIndustry.Food, CompanySize.Large, 'IT', 'Florence', 'Via dei Calzaiuoli 9'],
  [CompanyIndustry.Manufacturing, CompanySize.Medium, 'NZ', 'Auckland', '18 Customs St'],
  [CompanyIndustry.Finance, CompanySize.Enterprise, 'CH', 'Zurich', 'Bahnhofstrasse 45'],
  [CompanyIndustry.Retail, CompanySize.Large, 'US', 'Seattle', '1520 4th Ave'],
  [CompanyIndustry.Media, CompanySize.Small, 'FI', 'Helsinki', 'Mannerheimintie 12'],
];

const EMPLOYEES: Record<CompanySize, number> = {
  [CompanySize.Micro]: 8,
  [CompanySize.Small]: 34,
  [CompanySize.Medium]: 140,
  [CompanySize.Large]: 620,
  [CompanySize.Enterprise]: 4200,
};

const NOTES: readonly string[] = [
  'Renewal talks start in January. Finance wants a two-year price lock.',
  'New procurement lead since October; send her the security pack before the next call.',
  'Asked for a pilot in one region first, then a wider rollout in spring.',
  'Prefers invoices in one monthly batch, sent to the billing address only.',
];

function domainOf(name: string): string {
  return `${name.toLowerCase().replace(/[^a-z]+/g, '')}.example.com`;
}

export function createCompaniesFixtures(): Company[] {
  return COMPANY_DIRECTORY.map((entry, index) => {
    const [industry, size, country, city, address] = SEEDS[index % SEEDS.length];
    const employees = EMPLOYEES[size] + ((index * 37) % 23);
    const domain = domainOf(entry.name);
    return {
      id: entry.id,
      name: entry.name,
      industry,
      size,
      employees,
      country,
      city,
      address,
      website: `https://${domain}`,
      owner: COMPANY_OWNERS[index % COMPANY_OWNERS.length],
      annualRevenue: employees * (90_000 + ((index * 7919) % 60_000)),
      currency: 'USD',
      billingEmail: `billing@${domain}`,
      taxId: `${country}${String(100_000_000 + ((index * 48_271) % 899_999_999))}`,
      paymentTermsDays: [14, 30, 45, 60][index % 4],
      createdAt: new Date(
        COMPANIES_FIXTURE_NOW - ((index * 41) % 700) * MS_IN_DAY - index * MS_IN_HOUR,
      ).toISOString(),
    };
  });
}

export function createCompanyNotesFixtures(): CompanyNote[] {
  return COMPANY_DIRECTORY.slice(0, 12).flatMap((entry, index) =>
    Array.from({ length: (index % 3) + 1 }, (_, noteIndex) => ({
      id: `company-note-${index + 1}-${noteIndex + 1}`,
      companyId: entry.id,
      author: COMPANY_OWNERS[(index + noteIndex) % COMPANY_OWNERS.length],
      text: NOTES[(index + noteIndex) % NOTES.length],
      createdAt: new Date(
        COMPANIES_FIXTURE_NOW - (noteIndex * 9 + index) * MS_IN_DAY - noteIndex * 3 * MS_IN_HOUR,
      ).toISOString(),
    })),
  );
}
