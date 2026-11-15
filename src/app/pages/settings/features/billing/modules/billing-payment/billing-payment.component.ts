import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxCard } from '@tectra-ng/ui/card';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { BillingPaymentMethod } from '@moss-api/settings';

@Component({
  selector: 'moss-billing-payment',
  imports: [TranslocoDirective, TxIcon, TxAmount, TxCard, TxDatePipe],
  templateUrl: './billing-payment.component.html',
  styleUrl: './billing-payment.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BillingPaymentComponent {
  readonly method = input.required<BillingPaymentMethod>();
  readonly nextCharge = input.required<number>();
  readonly currency = input.required<string>();
  readonly renewsAt = input.required<string>();

  protected readonly expiry = computed(
    () => `${String(this.method().expMonth).padStart(2, '0')}/${this.method().expYear}`,
  );
}
