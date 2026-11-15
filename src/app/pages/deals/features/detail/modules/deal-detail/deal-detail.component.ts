import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  linkedSignal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxConfirmService } from '@tectra-ng/ui/confirm';
import { TxFileUploadHandlerEvent } from '@tectra-ng/ui/file-upload';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { isSameValue } from '@tectra-ng/utils/filter-state';
import { TxGoBack } from '@tectra-ng/utils/go-back';
import { TxTitle } from '@tectra-ng/utils/title';
import { firstValueFrom } from 'rxjs';
import { DealFile, DealLineItem, DealStage } from '@moss-api/deals';
import { DEAL_CLOSED_STAGES, DEAL_PIPELINE_STAGES } from '@moss-pages/deals/shared/deals-state';
import { ErrorMessagePipe, asApiError } from '@moss-pages/shared/errors';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import { DEAL_REOPEN_STAGE_INDEX } from '../../data/deal-detail.data';
import { createLineItems } from '../../functions/create-line-items';
import { toLineItemRows } from '../../functions/to-line-item-rows';
import { provideDealDetailScope } from '../../providers/transloco.provider';
import { DealDetailService } from '../../services/deal-detail.service';
import { DealLineItemChange } from '../../types/deal-line-item-change.interface';
import { DealCommentsComponent } from '../deal-comments/deal-comments.component';
import { DealDetailSkeletonComponent } from '../deal-detail-skeleton/deal-detail-skeleton.component';
import { DealFilesComponent } from '../deal-files/deal-files.component';
import { DealForecastComponent } from '../deal-forecast/deal-forecast.component';
import { DealLineItemsComponent } from '../deal-line-items/deal-line-items.component';
import { DealStagesComponent } from '../deal-stages/deal-stages.component';
import { DealSummaryComponent } from '../deal-summary/deal-summary.component';

@Component({
  selector: 'moss-deal-detail',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxButton,
    TxMessage,
    TxMessageActions,
    TxGoBack,
    ErrorMessagePipe,
    DealCommentsComponent,
    DealDetailSkeletonComponent,
    DealFilesComponent,
    DealForecastComponent,
    DealLineItemsComponent,
    DealStagesComponent,
    DealSummaryComponent,
  ],
  providers: [provideDealDetailScope(), DealDetailService],
  templateUrl: './deal-detail.component.html',
  styleUrl: './deal-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DealDetailComponent {
  private dealDetailService = inject(DealDetailService);
  private txConfirmService = inject(TxConfirmService);
  private translocoService = inject(TranslocoService);
  private txTitle = inject(TxTitle);
  private destroyRef = inject(DestroyRef);

  protected readonly deal = this.dealDetailService.deal;
  protected readonly comments = this.dealDetailService.comments;
  protected readonly files = this.dealDetailService.files;
  protected readonly commentItems = this.dealDetailService.commentItems;
  protected readonly fileItems = this.dealDetailService.fileItems;
  protected readonly isMovingStage = this.dealDetailService.isMovingStage;
  protected readonly isSavingForecast = this.dealDetailService.isSavingForecast;
  protected readonly isSavingItems = this.dealDetailService.isSavingItems;
  protected readonly isSavingAmount = this.dealDetailService.isSavingAmount;
  protected readonly isSavingComment = this.dealDetailService.isSavingComment;
  protected readonly deletingFileId = this.dealDetailService.deletingFileId;
  protected readonly commentControl = new FormControl('', { nonNullable: true });
  protected readonly isNotFound = computed(() => asApiError(this.deal.error())?.status === 404);

  private readonly dealValue = this.dealDetailService.dealValue;
  private readonly savedItems = computed(() => this.dealValue()?.lineItems ?? [], {
    equal: isSameValue,
  });

  protected readonly isLost = computed(() => this.dealValue()?.stage === DealStage.Lost);
  protected readonly isOpen = computed(() => {
    const stage = this.dealValue()?.stage;
    return !!stage && !DEAL_CLOSED_STAGES.includes(stage);
  });
  protected readonly probability = linkedSignal(() => this.dealValue()?.probability ?? 0);
  protected readonly priority = linkedSignal(() => this.dealValue()?.priority ?? 0);
  protected readonly forecastChanged = computed(() => {
    const deal = this.dealValue();
    return !!deal && (this.probability() !== deal.probability || this.priority() !== deal.priority);
  });
  protected readonly lineItems = linkedSignal<DealLineItem[]>(() => this.savedItems());
  protected readonly lineItemRows = computed(() => toLineItemRows(this.lineItems()));
  protected readonly lineItemsTotal = computed(() =>
    this.lineItemRows().reduce((sum, row) => sum + row.total, 0),
  );
  protected readonly itemsChanged = computed(
    () => !isSameValue(this.lineItems(), this.savedItems()),
  );

  constructor() {
    effect(() => {
      this.txTitle.setPage(this.dealValue()?.name, { translate: false });
    });
  }

  moveStage(stage: DealStage): void {
    this.dealDetailService
      .moveDealStage(stage)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe();
  }

  reopenDeal(): void {
    this.moveStage(DEAL_PIPELINE_STAGES[DEAL_REOPEN_STAGE_INDEX]);
  }

  confirmLost(): void {
    const deal = this.dealValue();
    if (!deal) {
      return;
    }
    const key = `${MossTranslationScope.DealDetail}.confirmLost`;
    void this.txConfirmService.dialog({
      title: this.translocoService.translate(`${key}.title`, { name: deal.name }),
      message: this.translocoService.translate(`${key}.message`),
      severity: 'danger',
      icon: 'times-circle',
      acceptLabel: this.translocoService.translate(`${key}.accept`),
      rejectLabel: this.translocoService.translate(`${key}.reject`),
      accept: () =>
        firstValueFrom(
          this.dealDetailService
            .moveDealStage(DealStage.Lost)
            .pipe(takeUntilDestroyed(this.destroyRef)),
        ),
    });
  }

  saveForecast(): void {
    this.dealDetailService
      .saveForecast({ probability: this.probability(), priority: this.priority() })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe();
  }

  revertForecast(): void {
    const deal = this.dealValue();
    if (deal) {
      this.probability.set(deal.probability);
      this.priority.set(deal.priority);
    }
  }

  changeLineItem(change: DealLineItemChange): void {
    this.lineItems.update((items) =>
      items.map((item) =>
        item.id === change.id ? { ...item, [change.field]: change.value } : item,
      ),
    );
  }

  removeLineItem(id: string): void {
    this.lineItems.update((items) => items.filter((item) => item.id !== id));
  }

  addLineItems(names: string[]): void {
    this.lineItems.update((items) => [...items, ...createLineItems(names, Date.now())]);
  }

  saveLineItems(): void {
    this.dealDetailService
      .saveLineItems({ lineItems: this.lineItems() })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe();
  }

  revertLineItems(): void {
    this.lineItems.set(this.savedItems());
  }

  applyItemsTotal(): void {
    this.dealDetailService
      .saveAmount(this.lineItemsTotal())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe();
  }

  addComment(): void {
    const text = this.commentControl.value.trim();
    if (!text) {
      return;
    }
    this.dealDetailService
      .addDealComment(text)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.commentControl.reset());
  }

  uploadFiles(event: TxFileUploadHandlerEvent): void {
    const failed = this.translocoService.translate(
      `${MossTranslationScope.DealDetail}.files.uploadFailed`,
    );
    this.dealDetailService
      .uploadDealFiles(event.files)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((uploaded) => (uploaded ? event.complete() : event.fail(failed)));
  }

  confirmDeleteFile(file: DealFile): void {
    const key = `${MossTranslationScope.DealDetail}.confirmDeleteFile`;
    void this.txConfirmService.dialog({
      title: this.translocoService.translate(`${key}.title`, { name: file.name }),
      message: this.translocoService.translate(`${key}.message`),
      severity: 'danger',
      icon: 'trash',
      acceptLabel: this.translocoService.translate(`${key}.accept`),
      rejectLabel: this.translocoService.translate(`${key}.reject`),
      accept: () =>
        firstValueFrom(
          this.dealDetailService.deleteDealFile(file).pipe(takeUntilDestroyed(this.destroyRef)),
          { defaultValue: undefined },
        ),
    });
  }

  reloadDeal(): void {
    this.dealDetailService.reloadDeal();
  }

  reloadComments(): void {
    this.dealDetailService.reloadComments();
  }

  reloadFiles(): void {
    this.dealDetailService.reloadFiles();
  }
}
