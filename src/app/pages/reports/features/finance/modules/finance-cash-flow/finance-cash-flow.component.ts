import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxChartValueFormat } from '@tectra-ng/charts/core';
import { TxWaterfallChart, TxWaterfallItem } from '@tectra-ng/charts/waterfall';
import { TxCard } from '@tectra-ng/ui/card';
import { FinanceCashFlowStep } from '@moss-api/finance-report';
import { FINANCE_CHART_HEIGHT } from '../../data/finance-report.data';
import { FINANCE_REPORT_SCOPE } from '../../data/finance-report-scope.data';

@Component({
  selector: 'moss-finance-cash-flow',
  imports: [TranslocoDirective, TxWaterfallChart, TxCard],
  templateUrl: './finance-cash-flow.component.html',
  styleUrl: './finance-cash-flow.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FinanceCashFlowComponent {
  private stepLabels = translateObjectSignal('cashFlow.steps', {}, FINANCE_REPORT_SCOPE);

  readonly steps = input.required<FinanceCashFlowStep[]>();
  readonly currency = input.required<string>();
  readonly loading = input(false);

  protected readonly height = FINANCE_CHART_HEIGHT;
  protected readonly items = computed<TxWaterfallItem[]>(() =>
    this.steps().map((step) => ({
      label: this.stepLabels()[step.step] ?? '',
      value: step.value,
      total: step.total,
    })),
  );
  protected readonly valueFormat = computed<TxChartValueFormat>(() => ({
    currency: this.currency(),
    currencyDisplay: 'narrowSymbol',
  }));
}
