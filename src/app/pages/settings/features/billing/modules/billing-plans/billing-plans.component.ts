import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxButton } from '@tectra-ng/ui/button';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxNumberPipe } from '@tectra-ng/utils/number';
import { BillingCycle } from '@moss-api/settings';
import { BillingPlanAction } from '../../types/billing-plan-action.enum';
import { BillingPlanCard } from '../../types/billing-plan-card.interface';

@Component({
  selector: 'moss-billing-plans',
  imports: [TranslocoDirective, TxIcon, TxAmount, TxButton, TxPill, TxNumberPipe],
  templateUrl: './billing-plans.component.html',
  styleUrl: './billing-plans.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BillingPlansComponent {
  readonly cards = input.required<BillingPlanCard[]>();
  readonly cycle = input.required<BillingCycle>();
  readonly currency = input.required<string>();
  readonly busy = input(false);
  readonly planSelected = output<BillingPlanCard>();

  protected readonly BillingPlanAction = BillingPlanAction;
  protected readonly BillingCycle = BillingCycle;
}
