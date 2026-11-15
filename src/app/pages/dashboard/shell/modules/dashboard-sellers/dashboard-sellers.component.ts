import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxBarList, TxBarListItem } from '@tectra-ng/charts/bar-list';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxCard } from '@tectra-ng/ui/card';
import { DashboardSeller } from '@moss-api/dashboard';
import { chartMoneyFormat } from '@moss-pages/shared/charts';

@Component({
  selector: 'moss-dashboard-sellers',
  imports: [TranslocoDirective, TxBarList, TxCard],
  templateUrl: './dashboard-sellers.component.html',
  styleUrl: './dashboard-sellers.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardSellersComponent {
  private txLocaleService = inject(TxLocaleService);

  readonly sellers = input.required<DashboardSeller[]>();
  readonly currency = input.required<string>();

  protected readonly items = computed<TxBarListItem[]>(() =>
    this.sellers().map((seller) => ({
      label: seller.name,
      value: seller.revenue,
      link: '/reports/team',
    })),
  );
  protected readonly valueFormat = computed(() =>
    chartMoneyFormat(this.txLocaleService.locale().intl, this.currency()),
  );
}
