import { provideTranslocoScope } from '@jsverse/transloco';
import { DEALS_BOARD_SCOPE } from '../data/deals-board-scope.data';

export function provideDealsBoardScope() {
  return provideTranslocoScope(DEALS_BOARD_SCOPE);
}
