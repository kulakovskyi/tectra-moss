import { MS_IN_SECOND } from '@tectra-ng/utils/date';
import { TxTableColumn } from '@tectra-ng/ui/table';
import { TxTreeTableNode } from '@tectra-ng/ui/tree-table';
import { GalleryBoard } from '../types/gallery-board.type';
import { GalleryLazyFolder } from '../types/gallery-lazy-folder.interface';
import { GalleryRevenueRow } from '../types/gallery-revenue-row.interface';
import { GalleryTreeGroup } from '../types/gallery-tree-group.interface';

export const GALLERY_REVENUE_TREE: TxTreeTableNode<GalleryRevenueRow>[] = [
  {
    key: 'europe',
    data: { name: '', groupKey: 'europe', quota: 420000, won: 356000, deals: 18, attainment: 85 },
    children: [
      {
        key: 'europe-enterprise',
        data: {
          name: '',
          groupKey: 'enterprise',
          quota: 260000,
          won: 231000,
          deals: 7,
          attainment: 89,
        },
        children: [
          {
            key: 'olivia',
            data: {
              name: 'Olivia Hart',
              groupKey: null,
              quota: 140000,
              won: 151000,
              deals: 4,
              attainment: 108,
            },
          },
          {
            key: 'daniel',
            data: {
              name: 'Daniel Reyes',
              groupKey: null,
              quota: 120000,
              won: 80000,
              deals: 3,
              attainment: 67,
            },
          },
        ],
      },
      {
        key: 'europe-growth',
        data: {
          name: '',
          groupKey: 'growth',
          quota: 160000,
          won: 125000,
          deals: 11,
          attainment: 78,
        },
        children: [
          {
            key: 'marta',
            data: {
              name: 'Marta Kowalska',
              groupKey: null,
              quota: 160000,
              won: 125000,
              deals: 11,
              attainment: 78,
            },
          },
        ],
      },
    ],
  },
  {
    key: 'north-america',
    data: {
      name: '',
      groupKey: 'northAmerica',
      quota: 510000,
      won: 472000,
      deals: 22,
      attainment: 93,
    },
    children: [
      {
        key: 'na-enterprise',
        data: {
          name: '',
          groupKey: 'enterprise',
          quota: 330000,
          won: 318000,
          deals: 9,
          attainment: 96,
        },
        children: [
          {
            key: 'tom',
            data: {
              name: 'Tom Becker',
              groupKey: null,
              quota: 180000,
              won: 172000,
              deals: 5,
              attainment: 96,
            },
          },
          {
            key: 'grace',
            data: {
              name: 'Grace Miller',
              groupKey: null,
              quota: 150000,
              won: 146000,
              deals: 4,
              attainment: 97,
            },
          },
        ],
      },
      {
        key: 'na-growth',
        data: {
          name: '',
          groupKey: 'growth',
          quota: 180000,
          won: 154000,
          deals: 13,
          attainment: 86,
        },
      },
    ],
  },
  {
    key: 'asia',
    data: { name: '', groupKey: 'asia', quota: 240000, won: 198000, deals: 9, attainment: 83 },
    children: [
      {
        key: 'priya',
        data: {
          name: 'Priya Nair',
          groupKey: null,
          quota: 240000,
          won: 198000,
          deals: 9,
          attainment: 83,
        },
      },
    ],
  },
];

export const GALLERY_REVENUE_COLUMNS: TxTableColumn[] = [
  { field: 'name', cardTitle: true, sortable: false, initialWidth: '16rem' },
  { field: 'deals', sortable: false, align: 'end' },
  { field: 'quota', sortable: false, align: 'end' },
  { field: 'won', sortable: false, align: 'end' },
  { field: 'attainment', sortable: false, initialWidth: '12rem' },
];

export const GALLERY_REVENUE_EXPANDED = ['europe', 'europe-enterprise'];

export const GALLERY_TREE_GROUPS: GalleryTreeGroup[] = [
  { key: 'europe', companies: ['Northwind', 'Umbrella Health', 'Wayne Retail', 'Tyrell Energy'] },
  { key: 'northAmerica', companies: ['Acme Corp', 'Initech', 'Stark Logistics', 'Soylent Foods'] },
  { key: 'asia', companies: ['Globex', 'Hooli', 'Cyberdyne'] },
];

export const GALLERY_TREE_EXPANDED = ['europe', 'northAmerica'];

export const GALLERY_LAZY_FOLDERS: GalleryLazyFolder[] = [
  { key: 'proposals', files: ['acme-corp-renewal.pdf', 'northwind-expansion.pdf'] },
  { key: 'contracts', files: ['globex-msa-2026.pdf', 'initech-order-form.pdf', 'hooli-dpa.pdf'] },
  { key: 'invoices', files: ['INV-1042.pdf', 'INV-1043.pdf'] },
];

export const GALLERY_LAZY_DELAY_MS = MS_IN_SECOND;

export const GALLERY_BOARD_STAGES = ['qualified', 'proposal', 'negotiation'];

export const GALLERY_BOARD_DEALS: GalleryBoard = {
  qualified: ['Initech', 'Vandelay Imports'],
  proposal: ['Northwind', 'Hooli'],
  negotiation: ['Acme Corp', 'Cyberdyne', 'Stark Logistics'],
};
