import { TxPillTone } from '@tectra-ng/ui/pill';
import { TxRowsPerPageOption } from '@tectra-ng/ui/paginator';
import { TxTableColumn } from '@tectra-ng/ui/table';
import { GalleryDealStage } from '../types/gallery-deal-stage.enum';
import { GalleryDeal } from '../types/gallery-deal.interface';
import { GalleryRegion } from '../types/gallery-region.enum';
import { GalleryTask } from '../types/gallery-task.interface';

export const GALLERY_DEALS: GalleryDeal[] = [
  {
    id: 'd-101',
    company: 'Acme Corp',
    contact: 'Laura Chen',
    owner: 'Olivia Hart',
    stage: GalleryDealStage.Negotiation,
    region: GalleryRegion.NorthAmerica,
    amount: 48000,
    probability: 70,
    closeDate: '2026-11-28',
  },
  {
    id: 'd-102',
    company: 'Northwind',
    contact: 'Marco Rossi',
    owner: 'Daniel Reyes',
    stage: GalleryDealStage.Proposal,
    region: GalleryRegion.Europe,
    amount: 23500,
    probability: 50,
    closeDate: '2026-12-05',
  },
  {
    id: 'd-103',
    company: 'Globex',
    contact: 'Hana Sato',
    owner: 'Priya Nair',
    stage: GalleryDealStage.Won,
    region: GalleryRegion.Asia,
    amount: 61200,
    probability: 100,
    closeDate: '2026-11-03',
  },
  {
    id: 'd-104',
    company: 'Initech',
    contact: 'Peter Gibbons',
    owner: 'Tom Becker',
    stage: GalleryDealStage.Qualified,
    region: GalleryRegion.NorthAmerica,
    amount: 12800,
    probability: 30,
    closeDate: '2026-12-19',
  },
  {
    id: 'd-105',
    company: 'Umbrella Health',
    contact: 'Alice Moreau',
    owner: 'Olivia Hart',
    stage: GalleryDealStage.Lead,
    region: GalleryRegion.Europe,
    amount: 9400,
    probability: 10,
    closeDate: '2027-01-14',
  },
  {
    id: 'd-106',
    company: 'Stark Logistics',
    contact: 'Ben Carter',
    owner: 'Daniel Reyes',
    stage: GalleryDealStage.Negotiation,
    region: GalleryRegion.NorthAmerica,
    amount: 37900,
    probability: 80,
    closeDate: '2026-11-30',
  },
  {
    id: 'd-107',
    company: 'Wayne Retail',
    contact: 'Sofia Lopez',
    owner: 'Priya Nair',
    stage: GalleryDealStage.Lost,
    region: GalleryRegion.Europe,
    amount: 15600,
    probability: 0,
    closeDate: '2026-10-21',
  },
  {
    id: 'd-108',
    company: 'Hooli',
    contact: 'Gavin Wu',
    owner: 'Tom Becker',
    stage: GalleryDealStage.Proposal,
    region: GalleryRegion.Asia,
    amount: 28400,
    probability: 45,
    closeDate: '2026-12-12',
  },
  {
    id: 'd-109',
    company: 'Soylent Foods',
    contact: 'Nora Blake',
    owner: 'Olivia Hart',
    stage: GalleryDealStage.Won,
    region: GalleryRegion.NorthAmerica,
    amount: 19750,
    probability: 100,
    closeDate: '2026-11-09',
  },
  {
    id: 'd-110',
    company: 'Vandelay Imports',
    contact: 'Art Vandelay',
    owner: 'Daniel Reyes',
    stage: GalleryDealStage.Qualified,
    region: GalleryRegion.Europe,
    amount: 8200,
    probability: 25,
    closeDate: '2027-01-07',
  },
  {
    id: 'd-111',
    company: 'Cyberdyne',
    contact: 'Miles Dyson',
    owner: 'Priya Nair',
    stage: GalleryDealStage.Negotiation,
    region: GalleryRegion.Asia,
    amount: 54300,
    probability: 65,
    closeDate: '2026-12-02',
  },
  {
    id: 'd-112',
    company: 'Tyrell Energy',
    contact: 'Rachel Kim',
    owner: 'Tom Becker',
    stage: GalleryDealStage.Lead,
    region: GalleryRegion.Europe,
    amount: 31000,
    probability: 15,
    closeDate: '2027-02-03',
  },
];

export const GALLERY_DEAL_COLUMNS: TxTableColumn[] = [
  {
    field: 'company',
    frozen: 'start',
    cardTitle: true,
    hideable: false,
    initialWidth: '12rem',
  },
  { field: 'contact', initialWidth: '9rem' },
  { field: 'owner', initialWidth: '11rem' },
  { field: 'stage', initialWidth: '8rem' },
  { field: 'region', initialWidth: '10rem', hidden: true },
  { field: 'probability', initialWidth: '9rem', align: 'end', hideInCard: true },
  { field: 'closeDate', initialWidth: '8rem' },
  { field: 'amount', frozen: 'end', align: 'end', initialWidth: '8rem' },
];

export const GALLERY_DEAL_STAGE_TONES: Record<GalleryDealStage, TxPillTone> = {
  [GalleryDealStage.Lead]: 'neutral',
  [GalleryDealStage.Qualified]: 'info',
  [GalleryDealStage.Proposal]: 'help',
  [GalleryDealStage.Negotiation]: 'warn',
  [GalleryDealStage.Won]: 'success',
  [GalleryDealStage.Lost]: 'danger',
};

export const GALLERY_DEAL_PAGE_SIZES: TxRowsPerPageOption[] = [5, 10];

export const GALLERY_DEAL_PAGE_SIZE = 5;

export const GALLERY_EXPANSION_COLUMNS: TxTableColumn[] = [
  { field: 'company', cardTitle: true },
  { field: 'owner' },
  { field: 'stage' },
  { field: 'amount', align: 'end' },
];

export const GALLERY_EDIT_COLUMNS: TxTableColumn[] = [
  { field: 'company', cardTitle: true, initialWidth: '12rem' },
  { field: 'contact', editable: true, initialWidth: '12rem' },
  { field: 'amount', editable: true, editType: 'numeric', align: 'end' },
  { field: 'probability', editable: true, editType: 'numeric', align: 'end' },
  { field: 'stage', editable: true },
];

export const GALLERY_EDIT_ROW_COUNT = 5;

export const GALLERY_TASKS: GalleryTask[] = [
  { id: 't-1', titleKey: 'demo', owner: 'Olivia Hart', company: 'Acme Corp', hours: 3 },
  { id: 't-2', titleKey: 'proposal', owner: 'Olivia Hart', company: 'Soylent Foods', hours: 5 },
  { id: 't-3', titleKey: 'contract', owner: 'Daniel Reyes', company: 'Northwind', hours: 2 },
  { id: 't-4', titleKey: 'followUp', owner: 'Daniel Reyes', company: 'Stark Logistics', hours: 1 },
  {
    id: 't-5',
    titleKey: 'onboarding',
    owner: 'Daniel Reyes',
    company: 'Vandelay Imports',
    hours: 6,
  },
  { id: 't-6', titleKey: 'pricing', owner: 'Priya Nair', company: 'Cyberdyne', hours: 4 },
  { id: 't-7', titleKey: 'review', owner: 'Priya Nair', company: 'Globex', hours: 2 },
  { id: 't-8', titleKey: 'demo', owner: 'Tom Becker', company: 'Hooli', hours: 3 },
  { id: 't-9', titleKey: 'followUp', owner: 'Tom Becker', company: 'Initech', hours: 1 },
];

export const GALLERY_TASK_COLUMNS: TxTableColumn[] = [
  { field: 'titleKey', cardTitle: true, sortable: false, initialWidth: '16rem' },
  { field: 'company', sortable: false, initialWidth: '12rem' },
  { field: 'hours', sortable: false, align: 'end' },
];

export const GALLERY_TASK_SPAN_COLUMNS: TxTableColumn[] = [
  { field: 'owner', sortable: false, initialWidth: '11rem' },
  { field: 'titleKey', sortable: false, initialWidth: '16rem' },
  { field: 'company', sortable: false },
];
