import { Injectable, Signal, WritableSignal, computed, inject, signal } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { TranslocoService, translateObjectSignal, translateSignal } from '@jsverse/transloco';
import { TxToastService } from '@tectra-ng/ui/toast';
import { EMPTY, Observable, catchError, finalize, map, of, tap } from 'rxjs';
import {
  Deal,
  DealComment,
  DealFile,
  DealPatch,
  DealStage,
  DealsApiService,
} from '@moss-api/deals';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import { DEAL_DETAIL_SCOPE } from '../data/deal-detail-scope.data';
import { fileIcon } from '../functions/file-icon';
import { DealFileRow } from '../types/deal-file-row.interface';

@Injectable()
export class DealDetailService {
  private dealsApiService = inject(DealsApiService);
  private apiErrorsService = inject(ApiErrorsService);
  private txToastService = inject(TxToastService);
  private translocoService = inject(TranslocoService);

  private stageTexts = translateObjectSignal('stages', {}, DEAL_DETAIL_SCOPE);
  private forecastSavedToast = translateSignal('toasts.forecastSaved', {}, DEAL_DETAIL_SCOPE);
  private itemsSavedToast = translateSignal('toasts.itemsSaved', {}, DEAL_DETAIL_SCOPE);
  private amountSavedToast = translateSignal('toasts.amountSaved', {}, DEAL_DETAIL_SCOPE);
  private commentAddedToast = translateSignal('toasts.commentAdded', {}, DEAL_DETAIL_SCOPE);
  private filesUploadedToast = translateSignal('toasts.filesUploaded', {}, DEAL_DETAIL_SCOPE);
  private fileDeletedToast = translateSignal('toasts.fileDeleted', {}, DEAL_DETAIL_SCOPE);

  private readonly dealId = toSignal(
    inject(ActivatedRoute).paramMap.pipe(map((params) => params.get('id') ?? undefined)),
    { initialValue: undefined },
  );

  readonly deal = rxResource({
    params: () => this.dealId(),
    stream: ({ params }) => this.dealsApiService.getDeal(params),
  });

  readonly comments = rxResource({
    params: () => this.dealId(),
    stream: ({ params }) => this.dealsApiService.listDealComments(params),
  });

  readonly files = rxResource({
    params: () => this.dealId(),
    stream: ({ params }) =>
      this.dealsApiService
        .listDealFiles(params)
        .pipe(
          map((files): DealFileRow[] =>
            files.map((file) => ({ ...file, icon: fileIcon(file.type, file.name) })),
          ),
        ),
  });

  readonly dealValue = computed(() => (this.deal.hasValue() ? this.deal.value() : undefined));
  readonly commentItems = computed(() =>
    this.comments.hasValue() ? this.comments.value() : undefined,
  );
  readonly fileItems = computed(() => (this.files.hasValue() ? this.files.value() : undefined));

  readonly isMovingStage = signal(false);
  readonly isSavingForecast = signal(false);
  readonly isSavingItems = signal(false);
  readonly isSavingAmount = signal(false);
  readonly isSavingComment = signal(false);
  readonly deletingFileId = signal<string | null>(null);

  moveDealStage(stage: DealStage): Observable<Deal> {
    const previous = this.dealValue();
    if (!previous || previous.stage === stage) {
      return EMPTY;
    }
    this.deal.set({ ...previous, stage });
    this.isMovingStage.set(true);
    return this.dealsApiService
      .moveDeal(previous.id, { stage, beforeId: null, afterId: null })
      .pipe(
        tap((deal) => {
          this.deal.set(deal);
          this.txToastService.success(
            this.translocoService.translate(`${MossTranslationScope.DealDetail}.toasts.moved`, {
              stage: this.stageTexts()?.[stage] ?? '',
            }),
          );
        }),
        catchError((error: unknown) => {
          this.deal.set(previous);
          this.apiErrorsService.toast(error);
          return EMPTY;
        }),
        finalize(() => this.isMovingStage.set(false)),
      );
  }

  saveForecast(patch: Pick<DealPatch, 'probability' | 'priority'>): Observable<Deal> {
    return this.patchDeal(patch, this.isSavingForecast, this.forecastSavedToast);
  }

  saveLineItems(patch: Pick<DealPatch, 'lineItems'>): Observable<Deal> {
    return this.patchDeal(patch, this.isSavingItems, this.itemsSavedToast);
  }

  saveAmount(amount: number): Observable<Deal> {
    return this.patchDeal({ amount }, this.isSavingAmount, this.amountSavedToast);
  }

  addDealComment(text: string): Observable<DealComment> {
    const dealId = this.dealId();
    if (!dealId) {
      return EMPTY;
    }
    this.isSavingComment.set(true);
    return this.dealsApiService.createDealComment(dealId, { text }).pipe(
      tap((comment) => {
        this.comments.update((comments) => [comment, ...(comments ?? [])]);
        this.txToastService.success(this.commentAddedToast());
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isSavingComment.set(false)),
    );
  }

  uploadDealFiles(files: File[]): Observable<DealFile[] | null> {
    const dealId = this.dealId();
    if (!dealId || !files.length) {
      return of(null);
    }
    return this.dealsApiService.uploadDealFiles(dealId, files).pipe(
      tap((uploaded) => {
        this.files.update((current) => [
          ...uploaded.map((file) => ({ ...file, icon: fileIcon(file.type, file.name) })),
          ...(current ?? []),
        ]);
        this.txToastService.success(this.filesUploadedToast());
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return of(null);
      }),
    );
  }

  deleteDealFile(file: DealFile): Observable<void> {
    this.deletingFileId.set(file.id);
    return this.dealsApiService.deleteDealFile(file.dealId, file.id).pipe(
      tap(() => {
        this.files.update((files) => files?.filter((item) => item.id !== file.id));
        this.txToastService.success(this.fileDeletedToast());
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.deletingFileId.set(null)),
    );
  }

  reloadDeal(): void {
    this.deal.reload();
  }

  reloadComments(): void {
    this.comments.reload();
  }

  reloadFiles(): void {
    this.files.reload();
  }

  private patchDeal(
    patch: DealPatch,
    saving: WritableSignal<boolean>,
    toast: Signal<string>,
  ): Observable<Deal> {
    const dealId = this.dealId();
    if (!dealId) {
      return EMPTY;
    }
    saving.set(true);
    return this.dealsApiService.updateDeal(dealId, patch).pipe(
      tap((deal) => {
        this.deal.set(deal);
        this.txToastService.success(toast());
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => saving.set(false)),
    );
  }
}
