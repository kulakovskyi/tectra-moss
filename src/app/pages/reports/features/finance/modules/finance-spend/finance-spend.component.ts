import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxChartValueFormat } from '@tectra-ng/charts/core';
import { TxTreemap, TxTreemapItem } from '@tectra-ng/charts/treemap';
import { TxCard } from '@tectra-ng/ui/card';
import { FinanceSpendGroup, FinanceSpendLine } from '@moss-api/finance-report';
import { FINANCE_CHART_HEIGHT } from '../../data/finance-report.data';
import { FINANCE_REPORT_SCOPE } from '../../data/finance-report-scope.data';

@Component({
  selector: 'moss-finance-spend',
  imports: [TranslocoDirective, TxTreemap, TxCard],
  templateUrl: './finance-spend.component.html',
  styleUrl: './finance-spend.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FinanceSpendComponent {
  private texts = translateObjectSignal('spend', {}, FINANCE_REPORT_SCOPE);

  readonly spend = input.required<FinanceSpendLine[]>();
  readonly currency = input.required<string>();
  readonly loading = input(false);

  protected readonly height = FINANCE_CHART_HEIGHT;
  protected readonly items = computed<TxTreemapItem[]>(() =>
    Object.values(FinanceSpendGroup)
      .map((group) => ({
        label: this.texts()['groups']?.[group] ?? '',
        children: this.spend()
          .filter((line) => line.group === group)
          .map((line) => ({
            label: this.texts()['items']?.[line.item] ?? '',
            value: line.amount,
          })),
      }))
      .filter((group) => group.children.length),
  );
  protected readonly valueFormat = computed<TxChartValueFormat>(() => ({
    currency: this.currency(),
    currencyDisplay: 'narrowSymbol',
  }));
}
