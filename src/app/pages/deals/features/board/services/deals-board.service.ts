import { Injectable, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { TranslocoService, translateObjectSignal, translateSignal } from '@jsverse/transloco';
import { TxKanbanColumn, TxKanbanItemDrop } from '@tectra-ng/blocks/kanban';
import { pageToFirst } from '@tectra-ng/ui/paginator';
import { TxTableLazyLoadEvent } from '@tectra-ng/ui/table';
import { TxToastService } from '@tectra-ng/ui/toast';
import { isSameValue, txFilterState } from '@tectra-ng/utils/filter-state';
import { EMPTY, Observable, catchError, finalize, tap } from 'rxjs';
import { CompaniesApiService } from '@moss-api/companies';
import { Deal, DealDraft, DealsApiService } from '@moss-api/deals';
import { isApiError, toListQuery } from '@moss-api/shared/http';
import { DEAL_CLOSED_STAGES, DEAL_STAGES } from '@moss-pages/deals/shared/deals-state';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import { DEALS_INITIAL_FILTERS } from '../data/deals-board.data';
import { DEALS_BOARD_SCOPE } from '../data/deals-board-scope.data';
import { isDealStage } from '../functions/is-deal-stage';
import { moveDealInList } from '../functions/move-deal-in-list';
import { toDealsBoardQuery, toDealsQuery } from '../functions/to-deals-query';
import { DealsView } from '../types/deals-view.enum';

@Injectable()
export class DealsBoardService {
  private dealsApiService = inject(DealsApiService);
  private companiesApiService = inject(CompaniesApiService);
  private apiErrorsService = inject(ApiErrorsService);
  private txToastService = inject(TxToastService);
  private translocoService = inject(TranslocoService);

  private stageTexts = translateObjectSignal('stages', {}, DEALS_BOARD_SCOPE);
  private createdToast = translateSignal('toasts.created', {}, DEALS_BOARD_SCOPE);

  readonly filters = txFilterState({
    key: 'moss.deals.filters',
    initial: DEALS_INITIAL_FILTERS,
    url: true,
  });

  private readonly boardQuery = computed(
    () =>
      this.filters.value().view === DealsView.Board
        ? toDealsBoardQuery(this.filters.value())
        : undefined,
    { equal: isSameValue },
  );

  private readonly listQuery = computed(
    () =>
      this.filters.value().view === DealsView.List ? toDealsQuery(this.filters.value()) : undefined,
    { equal: isSameValue },
  );

  readonly board = rxResource({
    params: () => this.boardQuery(),
    stream: ({ params }) => this.dealsApiService.listDealsBoard(params),
  });

  readonly list = rxResource({
    params: () => this.listQuery(),
    stream: ({ params }) => this.dealsApiService.listDeals(params),
  });

  readonly owners = rxResource({
    stream: () => this.dealsApiService.listDealOwners(),
  });

  readonly companyOptions = rxResource({
    stream: () => this.companiesApiService.listCompanyOptions(),
  });

  readonly boardDeals = computed(() => (this.board.hasValue() ? this.board.value() : undefined));
  readonly listPage = computed(() => (this.list.hasValue() ? this.list.value() : undefined));
  readonly columns = computed<TxKanbanColumn<Deal>[]>(() => {
    const texts = this.stageTexts();
    const deals = this.boardDeals() ?? [];
    return DEAL_STAGES.map((stage) => ({
      id: stage,
      title: texts?.[stage] ?? '',
      items: deals.filter((deal) => deal.stage === stage),
    }));
  });
  readonly columnTotals = computed<Record<string, number>>(() =>
    Object.fromEntries(
      this.columns().map((column) => [
        column.id,
        column.items.reduce((sum, deal) => sum + deal.amount, 0),
      ]),
    ),
  );
  readonly openDeals = computed(() =>
    (this.boardDeals() ?? []).filter((deal) => !DEAL_CLOSED_STAGES.includes(deal.stage)),
  );
  readonly openValue = computed(() => this.openDeals().reduce((sum, deal) => sum + deal.amount, 0));
  readonly first = computed(() =>
    pageToFirst(this.filters.value().page - 1, this.filters.value().limit),
  );
  readonly hasFilters = computed(
    () => !!this.filters.value().search || !!this.filters.value().ownerId,
  );
  readonly isLoading = computed(() => this.board.isLoading() || this.list.isLoading());

  readonly movingId = signal<string | null>(null);
  readonly isCreating = signal(false);
  readonly createErrors = signal<Record<string, string>>({});

  changeView(view: DealsView): void {
    this.filters.patch({ view });
  }

  changeSearch(search: string): void {
    this.filters.patch({ search: search.trim(), page: 1 });
  }

  changeOwner(ownerId: string | null): void {
    this.filters.patch({ ownerId, page: 1 });
  }

  changePage(event: TxTableLazyLoadEvent): void {
    this.filters.patch(toListQuery(event));
  }

  resetFilters(): void {
    this.filters.patch({ search: '', ownerId: null, page: 1 });
  }

  reloadDeals(): void {
    if (this.filters.value().view === DealsView.Board) {
      this.board.reload();
    } else {
      this.list.reload();
    }
  }

  moveDeal(drop: TxKanbanItemDrop): Observable<Deal> {
    const previous = this.boardDeals();
    const deal = previous?.find((item) => item.id === drop.itemId);
    if (!previous || !deal || !isDealStage(drop.toColumnId)) {
      return EMPTY;
    }
    const stage = drop.toColumnId;
    this.board.set(moveDealInList(previous, drop, stage));
    this.movingId.set(deal.id);
    return this.dealsApiService
      .moveDeal(deal.id, { stage, beforeId: drop.beforeId, afterId: drop.afterId })
      .pipe(
        tap((moved) => {
          this.board.update((deals) => deals?.map((item) => (item.id === moved.id ? moved : item)));
          if (drop.fromColumnId !== drop.toColumnId) {
            this.txToastService.success(
              this.translocoService.translate(`${MossTranslationScope.DealsBoard}.toasts.moved`, {
                name: moved.name,
                stage: this.stageTexts()?.[stage] ?? '',
              }),
            );
          }
        }),
        catchError((error: unknown) => {
          this.board.set(previous);
          this.apiErrorsService.toast(error);
          return EMPTY;
        }),
        finalize(() => this.movingId.set(null)),
      );
  }

  createDeal(draft: DealDraft): Observable<Deal> {
    this.isCreating.set(true);
    this.createErrors.set({});
    return this.dealsApiService.createDeal(draft).pipe(
      tap(() => {
        this.txToastService.success(this.createdToast());
        this.reloadDeals();
      }),
      catchError((error: unknown) => {
        if (isApiError(error)) {
          this.createErrors.set(error.fieldErrors);
        }
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isCreating.set(false)),
    );
  }

  clearCreateErrors(): void {
    this.createErrors.set({});
  }
}
