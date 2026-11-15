import { IntegrationsFilters } from '../types/integrations-filters.interface';

export const INTEGRATIONS_INITIAL_FILTERS: IntegrationsFilters = {
  search: '',
  category: null,
  connection: null,
};

export const INTEGRATIONS_SKELETON_CARDS: readonly number[] = [1, 2, 3, 4, 5, 6];
