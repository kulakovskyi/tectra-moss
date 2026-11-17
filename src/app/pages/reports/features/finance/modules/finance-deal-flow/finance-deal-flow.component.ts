import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxChartValueFormat } from '@tectra-ng/charts/core';
import { TxCandle, TxCandlestickChart } from '@tectra-ng/charts/candlestick';
import { TxCard } from '@tectra-ng/ui/card';
import { FinanceWeek } from '@moss-api/finance-report';
import { FINANCE_DEAL_FLOW_HEIGHT } from '../../data/finance-report.data';

@Component({
  selector: 'moss-finance-deal-flow',
  imports: [TranslocoDirective, TxCandlestickChart, TxCard],
  templateUrl: './finance-deal-flow.component.html',
  styleUrl: './finance-deal-flow.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FinanceDealFlowComponent {
  readonly weeks = input.required<FinanceWeek[]>();
  readonly currency = input.required<string>();
  readonly loading = input(false);

  protected readonly height = FINANCE_DEAL_FLOW_HEIGHT;
  protected readonly candles = computed<TxCandle[]>(() =>
    this.weeks().map((week) => ({
      x: new Date(week.week),
      open: week.open,
      high: week.high,
      low: week.low,
      close: week.close,
      volume: week.deals,
    })),
  );
  protected readonly valueFormat = computed<TxChartValueFormat>(() => ({
    currency: this.currency(),
    currencyDisplay: 'narrowSymbol',
  }));
}
