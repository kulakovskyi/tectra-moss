import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxPill } from '@tectra-ng/ui/pill';
import { BillingInvoiceStatus } from '@moss-api/settings';
import { BILLING_INVOICE_STATUS_TONES } from '../../data/settings-billing.data';

@Component({
  selector: 'moss-billing-invoice-status',
  imports: [TranslocoDirective, TxPill],
  templateUrl: './billing-invoice-status.component.html',
  styleUrl: './billing-invoice-status.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BillingInvoiceStatusComponent {
  readonly status = input.required<BillingInvoiceStatus>();

  protected readonly tone = computed(() => BILLING_INVOICE_STATUS_TONES[this.status()]);
}
