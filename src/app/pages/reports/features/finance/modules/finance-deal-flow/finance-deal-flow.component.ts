import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxCandle, TxCandlestickChart } from '@tectra-ng/charts/candlestick';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxCard } from '@tectra-ng/ui/card';
import { FinanceWeek } from '@moss-api/finance-report';
import { chartMoneyFormat } from '@moss-pages/shared/charts';
import { FINANCE_DEAL_FLOW_HEIGHT } from '../../data/finance-report.data';

@Component({
  selector: 'moss-finance-deal-flow',
  imports: [TranslocoDirective, TxCandlestickChart, TxCard],
  templateUrl: './finance-deal-flow.component.html',
  styleUrl: './finance-deal-flow.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FinanceDealFlowComponent {
  private txLocaleService = inject(TxLocaleService);

  readonly weeks = input.required<FinanceWeek[]>();
  readonly currency = input.required<string>();
  readonly loading = input(false);

  protected readonly height = FINANCE_DEAL_FLOW_HEIGHT;
  protected readonly candles = computed<TxCandle[]>(() => {
    const format = new Intl.DateTimeFormat(this.txLocaleService.locale().intl, {
      day: 'numeric',
      month: 'short',
      timeZone: 'UTC',
    });
    return this.weeks().map((week) => ({
      x: format.format(new Date(week.week)),
      open: week.open,
      high: week.high,
      low: week.low,
      close: week.close,
      volume: week.deals,
    }));
  });
  protected readonly valueFormat = computed(() =>
    chartMoneyFormat(this.txLocaleService.locale().intl, this.currency()),
  );
}
