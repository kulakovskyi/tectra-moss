import { TxTableColumn } from '@tectra-ng/ui/table';
import { DealStage } from '@moss-api/deals';
import { DealsFilters } from '../types/deals-filters.interface';
import { DealsView } from '../types/deals-view.enum';

export const DEALS_PAGE_SIZE = 10;

export const DEALS_PAGE_SIZES = [10, 20, 50];

export const DEALS_INITIAL_FILTERS: DealsFilters = {
  page: 1,
  limit: DEALS_PAGE_SIZE,
  sortField: 'closeDate',
  sortOrder: 'asc',
  search: '',
  ownerId: null,
  view: DealsView.Board,
};

export const DEALS_COLUMNS: readonly TxTableColumn[] = [
  { field: 'name', sortable: true, cardTitle: true, minWidth: '15rem' },
  { field: 'company', sortable: true, minWidth: '12rem' },
  { field: 'stage', sortable: true, minWidth: '9rem' },
  { field: 'amount', sortable: true, minWidth: '7rem', align: 'end' },
  { field: 'probability', sortable: true, minWidth: '6rem', align: 'end', hideInCard: true },
  { field: 'owner', sortable: true, minWidth: '9rem', hideInCard: true },
  { field: 'closeDate', sortable: true, minWidth: '8rem' },
];

export const DEAL_NEW_STAGES: readonly DealStage[] = [
  DealStage.Lead,
  DealStage.Qualified,
  DealStage.Proposal,
  DealStage.Negotiation,
];

export const DEAL_NAME_MAX_LENGTH = 120;

export const DEALS_SKELETON_COLUMNS: readonly number[] = [1, 2, 3, 4, 5, 6];

export const DEALS_SKELETON_CARDS: readonly number[] = [1, 2, 3];

export const DEALS_BOARD_HEIGHT = '70vh';

export const DEAL_DEFAULT_CLOSE_DAYS = 30;
