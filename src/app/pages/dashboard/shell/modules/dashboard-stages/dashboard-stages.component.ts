import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxColumnChart } from '@tectra-ng/charts/column';
import { TxChartSeries } from '@tectra-ng/charts/core';
import { TxCard } from '@tectra-ng/ui/card';
import { DashboardStageCount } from '@moss-api/dashboard';
import { DASHBOARD_CHART_HEIGHT } from '../../data/dashboard.data';
import { DASHBOARD_SCOPE } from '../../data/dashboard-scope.data';

@Component({
  selector: 'moss-dashboard-stages',
  imports: [TranslocoDirective, TxColumnChart, TxCard],
  templateUrl: './dashboard-stages.component.html',
  styleUrl: './dashboard-stages.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardStagesComponent {
  private texts = translateObjectSignal('stages', {}, DASHBOARD_SCOPE);

  readonly stages = input.required<DashboardStageCount[]>();

  protected readonly height = DASHBOARD_CHART_HEIGHT;
  protected readonly categories = computed(() =>
    this.stages().map((stage) => this.texts()?.['names']?.[stage.stage] ?? ''),
  );
  protected readonly series = computed<TxChartSeries[]>(() => [
    {
      name: this.texts()?.['thisQuarter'] ?? '',
      data: this.stages().map((stage) => stage.thisQuarter),
    },
    {
      name: this.texts()?.['lastQuarter'] ?? '',
      data: this.stages().map((stage) => stage.lastQuarter),
    },
  ]);
}
