import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  computed,
  effect,
  inject,
  input,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import {
  TranslocoDirective,
  TranslocoService,
  translateObjectSignal,
  translateSignal,
} from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxButton } from '@tectra-ng/ui/button';
import { TxConfirmService } from '@tectra-ng/ui/confirm';
import { TxExportField, TxExportOptions, TxExportPdf } from '@tectra-ng/ui/export';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxGoBack } from '@tectra-ng/utils/go-back';
import { TxTitle } from '@tectra-ng/utils/title';
import { firstValueFrom } from 'rxjs';
import { InvoiceEventKind, InvoiceKind, InvoiceStatus } from '@moss-api/invoices';
import {
  INVOICE_STATUS_ICONS,
  INVOICE_STATUS_TONES,
  invoiceTotals,
} from '@moss-pages/invoices/shared/invoices-state';
import { ErrorMessagePipe, asApiError } from '@moss-pages/shared/errors';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import {
  INVOICE_DATE_FORMAT,
  INVOICE_PDF_OPTIONS,
  INVOICE_PERCENT_FORMAT,
} from '../../data/invoice-detail.data';
import { INVOICE_DETAIL_SCOPE } from '../../data/invoice-detail-scope.data';
import { toInvoiceLineRows } from '../../functions/to-invoice-line-rows';
import { provideInvoiceDetailScope } from '../../providers/transloco.provider';
import { InvoiceDetailService } from '../../services/invoice-detail.service';
import { InvoicePdfRow } from '../../types/invoice-pdf-row.interface';
import { InvoiceDetailSkeletonComponent } from '../invoice-detail-skeleton/invoice-detail-skeleton.component';
import { InvoiceHistoryComponent } from '../invoice-history/invoice-history.component';
import { InvoicePaperComponent } from '../invoice-paper/invoice-paper.component';

@Component({
  selector: 'moss-invoice-detail',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxButton,
    TxExportPdf,
    TxMessage,
    TxMessageActions,
    TxPill,
    TxGoBack,
    ErrorMessagePipe,
    InvoiceDetailSkeletonComponent,
    InvoiceHistoryComponent,
    InvoicePaperComponent,
  ],
  providers: [provideInvoiceDetailScope(), InvoiceDetailService],
  templateUrl: './invoice-detail.component.html',
  styleUrl: './invoice-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InvoiceDetailComponent {
  private invoiceDetailService = inject(InvoiceDetailService);
  private txConfirmService = inject(TxConfirmService);
  private translocoService = inject(TranslocoService);
  private txLocaleService = inject(TxLocaleService);
  private txTitle = inject(TxTitle);
  private router = inject(Router);
  private document = inject(DOCUMENT);
  private destroyRef = inject(DestroyRef);

  readonly id = input.required<string>();

  protected readonly invoice = this.invoiceDetailService.invoiceResource(this.id);
  protected readonly isUpdating = this.invoiceDetailService.isUpdating;
  protected readonly isDuplicating = this.invoiceDetailService.isDuplicating;
  protected readonly statusTones = INVOICE_STATUS_TONES;
  protected readonly statusIcons = INVOICE_STATUS_ICONS;
  protected readonly isNotFound = computed(() => asApiError(this.invoice.error())?.status === 404);
  protected readonly current = computed(() =>
    this.invoice.hasValue() ? this.invoice.value() : undefined,
  );
  protected readonly rows = computed(() => toInvoiceLineRows(this.current()?.lines ?? []));
  protected readonly totals = computed(() =>
    invoiceTotals(this.current()?.lines ?? [], this.current()?.taxRate ?? 0),
  );
  protected readonly taxLabel = computed(() => {
    this.txLocaleService.locale();
    return this.txLocaleService.formatNumber(this.current()?.taxRate ?? 0, INVOICE_PERCENT_FORMAT);
  });
  protected readonly paidAt = computed(
    () => this.current()?.history.find((event) => event.kind === InvoiceEventKind.Paid)?.at ?? null,
  );
  protected readonly canSend = computed(() => this.current()?.status === InvoiceStatus.Draft);
  protected readonly canPay = computed(() => {
    const invoice = this.current();
    return (
      invoice?.kind === InvoiceKind.Invoice &&
      (invoice.status === InvoiceStatus.Sent || invoice.status === InvoiceStatus.Overdue)
    );
  });

  private readonly pdfParams = computed(() => {
    const invoice = this.current();
    this.txLocaleService.locale();
    if (!invoice) {
      return {};
    }
    return {
      number: invoice.number,
      customer: invoice.customer.name,
      due: this.txLocaleService.formatDate(new Date(invoice.dueDate), INVOICE_DATE_FORMAT),
      rate: this.taxLabel(),
    };
  });
  private readonly pdfKind = computed(() => this.current()?.kind ?? InvoiceKind.Invoice);
  private readonly pdfColumns = translateObjectSignal('pdf.columns', {}, INVOICE_DETAIL_SCOPE);
  private readonly pdfTitle = translateSignal(
    computed(() => `pdf.title.${this.pdfKind()}`),
    this.pdfParams,
    INVOICE_DETAIL_SCOPE,
  );
  private readonly pdfSubtitle = translateSignal(
    computed(() => `pdf.subtitle.${this.pdfKind()}`),
    this.pdfParams,
    INVOICE_DETAIL_SCOPE,
  );
  private readonly pdfSubtotal = translateSignal('pdf.subtotal', {}, INVOICE_DETAIL_SCOPE);
  private readonly pdfTax = translateSignal('pdf.tax', this.pdfParams, INVOICE_DETAIL_SCOPE);
  private readonly pdfTotal = translateSignal('pdf.total', {}, INVOICE_DETAIL_SCOPE);

  protected readonly pdfRows = computed<InvoicePdfRow[]>(() => {
    const totals = this.totals();
    return [
      ...this.rows().map((row) => ({
        description: row.description,
        quantity: row.quantity,
        unitPrice: row.unitPrice,
        amount: row.amount,
      })),
      {
        description: this.pdfSubtotal(),
        quantity: null,
        unitPrice: null,
        amount: totals.subtotal,
      },
      { description: this.pdfTax(), quantity: null, unitPrice: null, amount: totals.tax },
      {
        description: this.pdfTotal(),
        quantity: null,
        unitPrice: null,
        amount: totals.total,
      },
    ];
  });
  protected readonly pdfFields = computed<TxExportField<InvoicePdfRow>[]>(() => {
    const columns = this.pdfColumns();
    const currency = this.current()?.currency ?? '';
    const money = (value: unknown) =>
      typeof value === 'number' ? this.formatMoney(value, currency) : '';
    return [
      { field: 'description', title: columns?.['description'] ?? '' },
      { field: 'quantity', title: columns?.['quantity'] ?? '', align: 'end', width: 8 },
      {
        field: 'unitPrice',
        title: columns?.['unitPrice'] ?? '',
        align: 'end',
        width: 14,
        aggregator: money,
      },
      {
        field: 'amount',
        title: columns?.['amount'] ?? '',
        align: 'end',
        width: 14,
        aggregator: money,
      },
    ];
  });
  protected readonly pdfOptions = computed<TxExportOptions>(() => {
    return {
      ...INVOICE_PDF_OPTIONS,
      title: this.pdfTitle(),
      subtitle: this.pdfSubtitle(),
    };
  });

  constructor() {
    effect(() => {
      this.txTitle.setPage(this.current()?.number, { translate: false });
    });
  }

  reloadInvoice(): void {
    this.invoice.reload();
  }

  printInvoice(): void {
    this.document.defaultView?.print();
  }

  duplicateInvoice(): void {
    this.invoiceDetailService
      .duplicateInvoice(this.id())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((copy) => void this.router.navigate(['/invoices', copy.id]));
  }

  confirmSend(): void {
    const invoice = this.current();
    if (!invoice) {
      return;
    }
    const key = `${MossTranslationScope.InvoiceDetail}.confirmSend`;
    void this.txConfirmService.dialog({
      title: this.translocoService.translate(`${key}.title`, { number: invoice.number }),
      message: this.translocoService.translate(`${key}.message.${invoice.kind}`, {
        customer: invoice.customer.name,
      }),
      severity: 'info',
      icon: 'send',
      acceptLabel: this.translocoService.translate(`${key}.accept`),
      rejectLabel: this.translocoService.translate(`${key}.reject`),
      accept: () =>
        firstValueFrom(
          this.invoiceDetailService
            .markInvoiceSent(invoice.id)
            .pipe(takeUntilDestroyed(this.destroyRef)),
        ).then((updated) => this.invoice.set(updated)),
    });
  }

  confirmPaid(): void {
    const invoice = this.current();
    if (!invoice) {
      return;
    }
    const key = `${MossTranslationScope.InvoiceDetail}.confirmPaid`;
    void this.txConfirmService.dialog({
      title: this.translocoService.translate(`${key}.title`, { number: invoice.number }),
      message: this.translocoService.translate(`${key}.message`, {
        total: this.formatMoney(this.totals().total, invoice.currency),
        customer: invoice.customer.name,
      }),
      severity: 'success',
      icon: 'check-circle',
      acceptLabel: this.translocoService.translate(`${key}.accept`),
      rejectLabel: this.translocoService.translate(`${key}.reject`),
      accept: () =>
        firstValueFrom(
          this.invoiceDetailService
            .markInvoicePaid(invoice.id)
            .pipe(takeUntilDestroyed(this.destroyRef)),
        ).then((updated) => this.invoice.set(updated)),
    });
  }

  private formatMoney(value: number, currency: string): string {
    return this.txLocaleService.formatNumber(value, { style: 'currency', currency });
  }
}
