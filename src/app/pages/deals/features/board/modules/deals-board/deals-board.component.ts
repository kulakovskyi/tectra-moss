import { ChangeDetectionStrategy, Component, DestroyRef, Injector, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import {
  TxKanban,
  TxKanbanCard,
  TxKanbanColumnHeader,
  TxKanbanEmpty,
  TxKanbanItemDrop,
} from '@tectra-ng/blocks/kanban';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxButton } from '@tectra-ng/ui/button';
import { TxButtonGroup } from '@tectra-ng/ui/button-group';
import { TxDialogService } from '@tectra-ng/ui/dialog';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxPill, TxPillTone } from '@tectra-ng/ui/pill';
import { TxTableLazyLoadEvent } from '@tectra-ng/ui/table';
import { TxNumberPipe } from '@tectra-ng/utils/number';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { Deal } from '@moss-api/deals';
import { DEAL_MONEY_FORMAT, DEAL_STAGE_TONES } from '@moss-pages/deals/shared/deals-state';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { DEALS_BOARD_HEIGHT } from '../../data/deals-board.data';
import { DealCreateDialogComponent } from '../../modals/deal-create-dialog/deal-create-dialog.component';
import { provideDealsBoardScope } from '../../providers/transloco.provider';
import { DealsBoardService } from '../../services/deals-board.service';
import { DealsView } from '../../types/deals-view.enum';
import { DealCardComponent } from '../deal-card/deal-card.component';
import { DealsFiltersComponent } from '../deals-filters/deals-filters.component';
import { DealsSkeletonComponent } from '../deals-skeleton/deals-skeleton.component';
import { DealsTableComponent } from '../deals-table/deals-table.component';

@Component({
  selector: 'moss-deals-board',
  imports: [
    TranslocoDirective,
    TxEmptyState,
    TxKanban,
    TxKanbanCard,
    TxKanbanColumnHeader,
    TxKanbanEmpty,
    TxPageHeader,
    TxAmount,
    TxButton,
    TxButtonGroup,
    TxMessage,
    TxMessageActions,
    TxPill,
    TxNumberPipe,
    TxPluralFormPipe,
    ErrorMessagePipe,
    DealCardComponent,
    DealsFiltersComponent,
    DealsSkeletonComponent,
    DealsTableComponent,
  ],
  providers: [provideDealsBoardScope(), DealsBoardService],
  templateUrl: './deals-board.component.html',
  styleUrl: './deals-board.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DealsBoardComponent {
  private dealsBoardService = inject(DealsBoardService);
  private txDialogService = inject(TxDialogService);
  private injector = inject(Injector);
  private destroyRef = inject(DestroyRef);

  protected readonly views = DealsView;
  protected readonly boardHeight = DEALS_BOARD_HEIGHT;
  protected readonly moneyFormat = DEAL_MONEY_FORMAT;
  protected readonly stageTones: Record<string, TxPillTone> = DEAL_STAGE_TONES;
  protected readonly dealId = (deal: Deal): string => deal.id;
  protected readonly filters = this.dealsBoardService.filters;
  protected readonly board = this.dealsBoardService.board;
  protected readonly list = this.dealsBoardService.list;
  protected readonly boardDeals = this.dealsBoardService.boardDeals;
  protected readonly listPage = this.dealsBoardService.listPage;
  protected readonly columns = this.dealsBoardService.columns;
  protected readonly columnTotals = this.dealsBoardService.columnTotals;
  protected readonly openDeals = this.dealsBoardService.openDeals;
  protected readonly openValue = this.dealsBoardService.openValue;
  protected readonly first = this.dealsBoardService.first;
  protected readonly hasFilters = this.dealsBoardService.hasFilters;
  protected readonly movingId = this.dealsBoardService.movingId;

  changeView(view: DealsView): void {
    this.dealsBoardService.changeView(view);
  }

  moveDeal(drop: TxKanbanItemDrop): void {
    this.dealsBoardService.moveDeal(drop).pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
  }

  changePage(event: TxTableLazyLoadEvent): void {
    this.dealsBoardService.changePage(event);
  }

  resetFilters(): void {
    this.dealsBoardService.resetFilters();
  }

  reloadDeals(): void {
    this.dealsBoardService.reloadDeals();
  }

  openCreateDialog(): void {
    this.txDialogService.open(DealCreateDialogComponent, {
      size: 'medium',
      injector: this.injector,
    });
  }
}
