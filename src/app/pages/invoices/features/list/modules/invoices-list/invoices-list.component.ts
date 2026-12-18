import { TxSelectButton, TxSelectButtonItemTemplate } from '@tectra-ng/ui/select-button';
import { TxBadge } from '@tectra-ng/ui/badge';
import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxButton } from '@tectra-ng/ui/button';
import { TxHighlightText } from '@tectra-ng/ui/highlight-text';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxPill } from '@tectra-ng/ui/pill';
import {
  TxTable,
  TxTableAction,
  TxTableActions,
  TxTableActionsTemplate,
  TxTableCell,
  TxTableColumn,
  TxTableEmpty,
  TxTableLazyLoadEvent,
} from '@tectra-ng/ui/table';
import { TxTabItem, TxTabValue } from '@tectra-ng/ui/tabs';
import { TxTag } from '@tectra-ng/ui/tag';
import { TxTooltip } from '@tectra-ng/ui/tooltip';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { Invoice } from '@moss-api/invoices';
import {
  INVOICE_KIND_SEVERITIES,
  INVOICE_STATUSES,
  INVOICE_STATUS_ICONS,
  INVOICE_STATUS_TONES,
} from '@moss-pages/invoices/shared/invoices-state';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { INVOICES_ALL_TAB, INVOICES_COLUMNS } from '../../data/invoices-list.data';
import { INVOICES_LIST_SCOPE } from '../../data/invoices-list-scope.data';
import { provideInvoicesListScope } from '../../providers/transloco.provider';
import { InvoicesListService } from '../../services/invoices-list.service';
import { InvoicesFiltersComponent } from '../invoices-filters/invoices-filters.component';
import { InvoicesSkeletonComponent } from '../invoices-skeleton/invoices-skeleton.component';
import { InvoicesSummaryComponent } from '../invoices-summary/invoices-summary.component';

@Component({
  selector: 'moss-invoices-list',
  imports: [
    TxSelectButton,
    TxSelectButtonItemTemplate,
    TxBadge,
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxAmount,
    TxButton,
    TxHighlightText,
    TxMessage,
    TxMessageActions,
    TxPill,
    TxTable,
    TxTableAction,
    TxTableActions,
    TxTableActionsTemplate,
    TxTableCell,
    TxTableEmpty,
    TxTag,
    TxTooltip,
    TxDatePipe,
    TxPluralFormPipe,
    ErrorMessagePipe,
    InvoicesFiltersComponent,
    InvoicesSkeletonComponent,
    InvoicesSummaryComponent,
  ],
  providers: [provideInvoicesListScope(), InvoicesListService],
  templateUrl: './invoices-list.component.html',
  styleUrl: './invoices-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InvoicesListComponent {
  private invoicesListService = inject(InvoicesListService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);
  private columnHeaders = translateObjectSignal('columns', {}, INVOICES_LIST_SCOPE);
  private tabTexts = translateObjectSignal('tabs', {}, INVOICES_LIST_SCOPE);

  protected readonly statusTones = INVOICE_STATUS_TONES;
  protected readonly statusIcons = INVOICE_STATUS_ICONS;
  protected readonly kindSeverities = INVOICE_KIND_SEVERITIES;
  protected readonly rowTypes: readonly Invoice[] = [];
  protected readonly filters = this.invoicesListService.filters;
  protected readonly invoices = this.invoicesListService.invoices;
  protected readonly invoicesPage = this.invoicesListService.invoicesPage;
  protected readonly summary = this.invoicesListService.summary;
  protected readonly first = this.invoicesListService.first;
  protected readonly total = this.invoicesListService.total;
  protected readonly duplicatingId = this.invoicesListService.duplicatingId;
  protected readonly tab = computed<TxTabValue>(
    () => this.filters.value().status ?? INVOICES_ALL_TAB,
  );
  protected readonly tabs = computed<TxTabItem[]>(() => {
    const texts = this.tabTexts();
    const summary = this.summary.hasValue() ? this.summary.value() : undefined;
    return [
      {
        value: INVOICES_ALL_TAB,
        label: texts?.[INVOICES_ALL_TAB] ?? '',
        badge: summary?.total ?? null,
      },
      ...INVOICE_STATUSES.map((status) => ({
        value: status,
        label: texts?.[status] ?? '',
        badge: summary?.counts[status] ?? null,
      })),
    ];
  });
  protected readonly columns = computed<TxTableColumn[]>(() => {
    const headers = this.columnHeaders();
    return INVOICES_COLUMNS.map((column) => ({ ...column, header: headers?.[column.field] ?? '' }));
  });

  selectTab(value: unknown): void {
    const status = INVOICE_STATUSES.find((item) => item === value) ?? null;
    this.invoicesListService.updateFilters({ status });
  }

  changePage(event: TxTableLazyLoadEvent): void {
    this.invoicesListService.changePage(event);
  }

  resetFilters(): void {
    this.invoicesListService.resetFilters();
  }

  reloadInvoices(): void {
    this.invoicesListService.reloadInvoices();
  }

  duplicateInvoice(invoice: Invoice): void {
    this.invoicesListService
      .duplicateInvoice(invoice.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((copy) => void this.router.navigate(['/invoices', copy.id]));
  }
}
