import { DealsQuery } from '@moss-api/deals';
import { DealsView } from './deals-view.enum';

export interface DealsFilters extends DealsQuery {
  view: DealsView;
}
