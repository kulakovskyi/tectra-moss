import { TectraDeepPartial, TectraPaginatorTokens } from '@tectra-ng/themes';
import { TxRowsPerPageOption } from '@tectra-ng/ui/paginator';
import { GalleryActivityKind } from '../types/gallery-activity-kind.enum';
import { GalleryActivity } from '../types/gallery-activity.interface';
import { GalleryCompany } from '../types/gallery-company.interface';
import { GalleryIndustry } from '../types/gallery-industry.enum';
import { GalleryTimelineEvent } from '../types/gallery-timeline-event.interface';

export const GALLERY_COMPANIES: GalleryCompany[] = [
  {
    id: 'c-1',
    name: 'Acme Corp',
    industry: GalleryIndustry.Software,
    owner: 'Olivia Hart',
    openDeals: 4,
    pipeline: 128000,
  },
  {
    id: 'c-2',
    name: 'Northwind',
    industry: GalleryIndustry.Logistics,
    owner: 'Daniel Reyes',
    openDeals: 2,
    pipeline: 46500,
  },
  {
    id: 'c-3',
    name: 'Globex',
    industry: GalleryIndustry.Finance,
    owner: 'Priya Nair',
    openDeals: 3,
    pipeline: 92300,
  },
  {
    id: 'c-4',
    name: 'Initech',
    industry: GalleryIndustry.Software,
    owner: 'Tom Becker',
    openDeals: 1,
    pipeline: 12800,
  },
  {
    id: 'c-5',
    name: 'Umbrella Health',
    industry: GalleryIndustry.Health,
    owner: 'Olivia Hart',
    openDeals: 2,
    pipeline: 31400,
  },
  {
    id: 'c-6',
    name: 'Wayne Retail',
    industry: GalleryIndustry.Retail,
    owner: 'Priya Nair',
    openDeals: 1,
    pipeline: 15600,
  },
  {
    id: 'c-7',
    name: 'Tyrell Energy',
    industry: GalleryIndustry.Energy,
    owner: 'Tom Becker',
    openDeals: 2,
    pipeline: 54000,
  },
  {
    id: 'c-8',
    name: 'Stark Logistics',
    industry: GalleryIndustry.Logistics,
    owner: 'Daniel Reyes',
    openDeals: 3,
    pipeline: 66700,
  },
];

export const GALLERY_COMPANY_PAGE_SIZE = 4;

export const GALLERY_PAGINATOR_TOTAL = 240;

export const GALLERY_PAGINATOR_SIZES: TxRowsPerPageOption[] = [10, 20, 50];

export const GALLERY_PAGINATOR_PAGE_SIZE = 10;

export const GALLERY_JUMP_INPUT_TOKENS: TectraDeepPartial<TectraPaginatorTokens> = {
  jumpToPageInput: { maxWidth: '4.5rem' },
};

export const GALLERY_TIMELINE_EVENTS: GalleryTimelineEvent[] = [
  { id: 'e-1', key: 'created', date: '2026-10-02', icon: 'plus' },
  { id: 'e-2', key: 'demo', date: '2026-10-14', icon: 'video' },
  { id: 'e-3', key: 'proposal', date: '2026-10-29', icon: 'file' },
  { id: 'e-4', key: 'signed', date: '2026-11-12', icon: 'check' },
];

const GALLERY_ACTIVITY_PEOPLE = ['Olivia Hart', 'Daniel Reyes', 'Priya Nair', 'Tom Becker'];

const GALLERY_ACTIVITY_COMPANIES = ['Acme Corp', 'Northwind', 'Globex', 'Initech', 'Hooli'];

const GALLERY_ACTIVITY_KINDS = Object.values(GalleryActivityKind);

export const GALLERY_ACTIVITY_COUNT = 10_000;

export const GALLERY_ACTIVITY: GalleryActivity[] = Array.from(
  { length: GALLERY_ACTIVITY_COUNT },
  (_, index) => ({
    id: index + 1,
    kind: GALLERY_ACTIVITY_KINDS[index % GALLERY_ACTIVITY_KINDS.length],
    person: GALLERY_ACTIVITY_PEOPLE[Math.floor(index / 3) % GALLERY_ACTIVITY_PEOPLE.length],
    company: GALLERY_ACTIVITY_COMPANIES[index % GALLERY_ACTIVITY_COMPANIES.length],
  }),
);

export const GALLERY_ACTIVITY_ROW_HEIGHT = 48;
