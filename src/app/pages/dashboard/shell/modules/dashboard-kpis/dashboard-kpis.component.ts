import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxSparkline } from '@tectra-ng/ui/sparkline';
import { TxStatTile, TxStatTiles } from '@tectra-ng/ui/stat-tiles';
import { TxNumberPipe } from '@tectra-ng/utils/number';
import { DashboardKpi } from '@moss-api/dashboard';
import {
  DASHBOARD_CHANGE_FORMAT,
  DASHBOARD_KPI_FORMATS,
  DASHBOARD_KPI_ICONS,
} from '../../data/dashboard.data';
import { DashboardKpiView } from '../../types/dashboard-kpi-view.interface';

@Component({
  selector: 'moss-dashboard-kpis',
  imports: [TranslocoDirective, TxPill, TxSparkline, TxStatTile, TxStatTiles, TxNumberPipe],
  templateUrl: './dashboard-kpis.component.html',
  styleUrl: './dashboard-kpis.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardKpisComponent {
  readonly kpis = input.required<DashboardKpi[]>();
  readonly currency = input.required<string>();

  protected readonly changeFormat = DASHBOARD_CHANGE_FORMAT;
  protected readonly views = computed<DashboardKpiView[]>(() =>
    this.kpis().map((kpi) => ({
      key: kpi.key,
      icon: DASHBOARD_KPI_ICONS[kpi.key],
      value: kpi.value,
      format: { ...DASHBOARD_KPI_FORMATS[kpi.key], currency: this.currency() },
      change: kpi.change / 100,
      tone: kpi.change >= 0 ? 'success' : 'danger',
      trendIcon: kpi.change >= 0 ? 'arrow-up' : 'arrow-down',
      trend: kpi.trend,
    })),
  );
}
