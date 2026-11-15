import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxWaterfallChart, TxWaterfallItem } from '@tectra-ng/charts/waterfall';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxCard } from '@tectra-ng/ui/card';
import { FinanceCashFlowStep, FinanceCashStep } from '@moss-api/finance-report';
import { chartMoneyFormat } from '@moss-pages/shared/charts';
import { FINANCE_CHART_HEIGHT, FINANCE_OPENING_COLOR } from '../../data/finance-report.data';
import { FINANCE_REPORT_SCOPE } from '../../data/finance-report-scope.data';

@Component({
  selector: 'moss-finance-cash-flow',
  imports: [TranslocoDirective, TxWaterfallChart, TxCard],
  templateUrl: './finance-cash-flow.component.html',
  styleUrl: './finance-cash-flow.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FinanceCashFlowComponent {
  private txLocaleService = inject(TxLocaleService);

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
      color: step.step === FinanceCashStep.OpeningCash ? FINANCE_OPENING_COLOR : undefined,
    })),
  );
  protected readonly valueFormat = computed(() =>
    chartMoneyFormat(this.txLocaleService.locale().intl, this.currency()),
  );
}
