import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { InvoiceStatus, InvoicesSummary } from '@moss-api/invoices';
import { TxStatTile, TxStatTiles } from '@tectra-ng/ui/stat-tiles';
import { TxNumberPipe } from '@tectra-ng/utils/number';
import { INVOICES_SUMMARY_FORMAT } from '../../data/invoices-list.data';
import { InvoicesSummaryTile } from '../../types/invoices-summary-tile.interface';

@Component({
  selector: 'moss-invoices-summary',
  imports: [TranslocoDirective, TxStatTile, TxStatTiles, TxNumberPipe],
  templateUrl: './invoices-summary.component.html',
  styleUrl: './invoices-summary.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InvoicesSummaryComponent {
  readonly summary = input.required<InvoicesSummary>();

  protected readonly moneyFormat = computed(() => ({
    ...INVOICES_SUMMARY_FORMAT,
    currency: this.summary().currency,
  }));
  protected readonly tiles = computed<InvoicesSummaryTile[]>(() => {
    const summary = this.summary();
    return [
      { key: 'outstanding', icon: 'wallet', tone: 'info', value: summary.outstanding, money: true },
      {
        key: 'overdue',
        icon: 'exclamation-circle',
        tone: 'danger',
        value: summary.overdue,
        money: true,
      },
      { key: 'paid', icon: 'check-circle', tone: 'success', value: summary.paid, money: true },
      {
        key: 'drafts',
        icon: 'file-edit',
        tone: 'neutral',
        value: summary.counts[InvoiceStatus.Draft],
        money: false,
      },
    ];
  });
}
