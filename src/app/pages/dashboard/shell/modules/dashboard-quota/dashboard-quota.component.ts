import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxChartValueFormat } from '@tectra-ng/charts/core';
import { TxGauge } from '@tectra-ng/charts/gauge';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxCard } from '@tectra-ng/ui/card';
import { DashboardQuota } from '@moss-api/dashboard';

@Component({
  selector: 'moss-dashboard-quota',
  imports: [TranslocoDirective, TxGauge, TxAmount, TxCard],
  templateUrl: './dashboard-quota.component.html',
  styleUrl: './dashboard-quota.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardQuotaComponent {
  readonly quota = input.required<DashboardQuota>();
  readonly currency = input.required<string>();

  protected readonly valueFormat = computed<TxChartValueFormat>(() => ({
    currency: this.currency(),
    currencyDisplay: 'narrowSymbol',
  }));
  protected readonly left = computed(() =>
    Math.max(this.quota().target - this.quota().achieved, 0),
  );
}
