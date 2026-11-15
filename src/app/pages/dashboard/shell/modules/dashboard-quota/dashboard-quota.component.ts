import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxGauge } from '@tectra-ng/charts/gauge';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxCard } from '@tectra-ng/ui/card';
import { DashboardQuota } from '@moss-api/dashboard';
import { chartMoneyFormat } from '@moss-pages/shared/charts';

@Component({
  selector: 'moss-dashboard-quota',
  imports: [TranslocoDirective, TxGauge, TxAmount, TxCard],
  templateUrl: './dashboard-quota.component.html',
  styleUrl: './dashboard-quota.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardQuotaComponent {
  private txLocaleService = inject(TxLocaleService);

  readonly quota = input.required<DashboardQuota>();
  readonly currency = input.required<string>();

  protected readonly valueFormat = computed(() =>
    chartMoneyFormat(this.txLocaleService.locale().intl, this.currency()),
  );
  protected readonly left = computed(() =>
    Math.max(this.quota().target - this.quota().achieved, 0),
  );
}
