import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxCard } from '@tectra-ng/ui/card';
import { TxKnob } from '@tectra-ng/ui/knob';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { TxNumberPipe } from '@tectra-ng/utils/number';
import { BillingMeter } from '@moss-api/settings';
import { BILLING_KNOB_SIZE } from '../../data/settings-billing.data';
import { BillingMeterRow } from '../../types/billing-meter-row.interface';

@Component({
  selector: 'moss-billing-usage',
  imports: [FormsModule, TranslocoDirective, TxCard, TxKnob, TxProgressBar, TxNumberPipe],
  templateUrl: './billing-usage.component.html',
  styleUrl: './billing-usage.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BillingUsageComponent {
  readonly meters = input.required<BillingMeterRow[]>();
  readonly apiCalls = input.required<BillingMeter>();
  readonly apiCallsPercent = input.required<number>();

  protected readonly knobSize = BILLING_KNOB_SIZE;
}
