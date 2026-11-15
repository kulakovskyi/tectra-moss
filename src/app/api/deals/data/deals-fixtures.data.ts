import { MS_IN_DAY, MS_IN_HOUR } from '@tectra-ng/utils/date';
import { COMPANY_DIRECTORY } from '@moss-api/companies';
import { Deal, DealLineItem, DealOwner } from '../dto/deal.dto';
import { DealComment, DealFile } from '../dto/deal-details.dto';
import { DealStage } from '../dto/deal-stage.enum';

export const DEALS_FIXTURE_NOW = Date.parse('2026-11-12T16:00:00.000Z');

export const DEALS_CURRENCY = 'USD';

export const DEAL_OWNERS: readonly DealOwner[] = [
  { id: 'user-1', name: 'Olivia Hart' },
  { id: 'user-2', name: 'Daniel Reyes' },
  { id: 'user-3', name: 'Priya Nair' },
  { id: 'user-4', name: 'Tom Becker' },
];

export const DEAL_STAGE_PROBABILITY: Record<DealStage, number> = {
  [DealStage.Lead]: 10,
  [DealStage.Qualified]: 25,
  [DealStage.Proposal]: 50,
  [DealStage.Negotiation]: 75,
  [DealStage.Won]: 100,
  [DealStage.Lost]: 0,
};

const SUBJECTS: readonly string[] = [
  'Annual license renewal',
  'Fleet tracking rollout',
  'Support plan upgrade',
  'Regional pilot',
  'Data migration',
  'Team seats expansion',
  'Onboarding for new office',
  'Reporting add-on',
  'Two-year contract',
  'Partner portal',
  'Security review package',
  'Spring campaign tools',
];

const CATALOG: readonly Omit<DealLineItem, 'id' | 'quantity'>[] = [
  { name: 'Team plan seat', price: 480 },
  { name: 'Onboarding package', price: 2_400 },
  { name: 'Priority support', price: 3_600 },
  { name: 'Data migration', price: 5_200 },
  { name: 'API add-on', price: 1_800 },
  { name: 'Training workshop', price: 1_250 },
];

const STAGE_PLAN: readonly DealStage[] = [
  DealStage.Lead,
  DealStage.Qualified,
  DealStage.Proposal,
  DealStage.Lead,
  DealStage.Negotiation,
  DealStage.Qualified,
  DealStage.Proposal,
  DealStage.Won,
  DealStage.Lead,
  DealStage.Negotiation,
  DealStage.Lost,
  DealStage.Qualified,
];

const COMMENTS: readonly string[] = [
  'Sent the updated quote with the onboarding package included.',
  'Their CFO wants to compare a one-year and a two-year option before signing.',
  'Call went well. They need the security questionnaire back by Friday.',
  'Legal asked for two small changes in the data processing terms.',
];

const FILE_PLAN: readonly Omit<DealFile, 'id' | 'dealId' | 'uploadedBy' | 'uploadedAt'>[] = [
  { name: 'Q4 proposal.pdf', type: 'application/pdf', size: 700, url: '/demo/q4-proposal.pdf' },
  { name: 'Price list 2026.csv', type: 'text/csv', size: 124, url: '/demo/price-list-2026.csv' },
];

export const DEALS_FIXTURE_COUNT = 40;

function lineItemsFor(index: number): DealLineItem[] {
  return Array.from({ length: 1 + (index % 3) }, (_, step) => {
    const product = CATALOG[(index * 2 + step) % CATALOG.length];
    return {
      id: `line-${index + 1}-${step + 1}`,
      name: product.name,
      price: product.price,
      quantity: product.price < 1_000 ? 5 + ((index * 7) % 30) : 1 + ((index + step) % 3),
    };
  });
}

export function createDealsFixtures(): Deal[] {
  return Array.from({ length: DEALS_FIXTURE_COUNT }, (_, index) => {
    const company = COMPANY_DIRECTORY[(index * 5) % COMPANY_DIRECTORY.length];
    const stage = STAGE_PLAN[index % STAGE_PLAN.length];
    const lineItems = lineItemsFor(index);
    return {
      id: `deal-${index + 1}`,
      name: SUBJECTS[(index * 7) % SUBJECTS.length],
      company: { id: company.id, name: company.name },
      owner: DEAL_OWNERS[index % DEAL_OWNERS.length],
      stage,
      amount: lineItems.reduce((sum, item) => sum + item.quantity * item.price, 0),
      currency: DEALS_CURRENCY,
      probability: DEAL_STAGE_PROBABILITY[stage],
      priority: 1 + ((index * 3) % 5),
      closeDate: new Date(DEALS_FIXTURE_NOW + (((index * 11) % 90) - 20) * MS_IN_DAY)
        .toISOString()
        .slice(0, 10),
      lineItems,
      createdAt: new Date(
        DEALS_FIXTURE_NOW - ((index * 17) % 120) * MS_IN_DAY - index * MS_IN_HOUR,
      ).toISOString(),
    };
  });
}

export function createDealCommentsFixtures(): DealComment[] {
  return Array.from({ length: DEALS_FIXTURE_COUNT }, (_, index) => index).flatMap((index) =>
    Array.from({ length: index % 3 }, (_, step) => ({
      id: `deal-comment-${index + 1}-${step + 1}`,
      dealId: `deal-${index + 1}`,
      author: DEAL_OWNERS[(index + step + 1) % DEAL_OWNERS.length],
      text: COMMENTS[(index + step) % COMMENTS.length],
      createdAt: new Date(
        DEALS_FIXTURE_NOW - (step * 4 + (index % 6)) * MS_IN_DAY - step * 5 * MS_IN_HOUR,
      ).toISOString(),
    })),
  );
}

export function createDealFilesFixtures(): DealFile[] {
  return Array.from({ length: DEALS_FIXTURE_COUNT }, (_, index) => index).flatMap((index) =>
    Array.from({ length: index % 2 ? 1 : 2 }, (_, step) => ({
      ...FILE_PLAN[(index + step) % FILE_PLAN.length],
      id: `deal-file-${index + 1}-${step + 1}`,
      dealId: `deal-${index + 1}`,
      uploadedBy: DEAL_OWNERS[(index + step) % DEAL_OWNERS.length].name,
      uploadedAt: new Date(DEALS_FIXTURE_NOW - (step * 6 + 2) * MS_IN_DAY).toISOString(),
    })),
  );
}
