import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxChartValueFormat } from '@tectra-ng/charts/core';
import { TxBarList, TxBarListItem } from '@tectra-ng/charts/bar-list';
import { TxCard } from '@tectra-ng/ui/card';
import { DashboardSeller } from '@moss-api/dashboard';

@Component({
  selector: 'moss-dashboard-sellers',
  imports: [TranslocoDirective, TxBarList, TxCard],
  templateUrl: './dashboard-sellers.component.html',
  styleUrl: './dashboard-sellers.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardSellersComponent {
  readonly sellers = input.required<DashboardSeller[]>();
  readonly currency = input.required<string>();

  protected readonly items = computed<TxBarListItem[]>(() =>
    this.sellers().map((seller) => ({
      label: seller.name,
      value: seller.revenue,
      link: '/reports/team',
    })),
  );
  protected readonly valueFormat = computed<TxChartValueFormat>(() => ({
    currency: this.currency(),
    currencyDisplay: 'narrowSymbol',
  }));
}
