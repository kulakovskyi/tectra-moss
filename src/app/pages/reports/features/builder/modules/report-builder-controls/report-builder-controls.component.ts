import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxIcon } from '@tectra-ng/icons';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { TxCascadeSelect } from '@tectra-ng/ui/cascade-select';
import { TxDatePicker } from '@tectra-ng/ui/datepicker';
import { TxField } from '@tectra-ng/ui/field';
import { TxListbox } from '@tectra-ng/ui/listbox';
import { TxSelectOptionTemplate } from '@tectra-ng/ui/select';
import { TxTabItem, TxTabValue, TxTabs } from '@tectra-ng/ui/tabs';
import { TxTreeNode } from '@tectra-ng/ui/tree';
import { TxTreeSelect } from '@tectra-ng/ui/tree-select';
import { ReportBreakdown, ReportMetric } from '@moss-api/report-builder';
import {
  REPORT_BREAKDOWN_GROUPS,
  REPORT_CHART_ICONS,
  REPORT_METRIC_ICONS,
  REPORT_SCOPE_REGIONS,
} from '../../data/report-builder.data';
import { REPORT_BUILDER_SCOPE } from '../../data/report-builder-scope.data';
import { fromDateKey, toDateKey } from '../../functions/date-key';
import { ReportBuilderService } from '../../services/report-builder.service';
import { ReportChartType } from '../../types/report-chart-type.enum';
import { ReportOption } from '../../types/report-option.interface';
import { ReportScopeOption } from '../../types/report-scope-option.interface';

@Component({
  selector: 'moss-report-builder-controls',
  imports: [
    FormsModule,
    TranslocoDirective,
    TxButton,
    TxCard,
    TxCascadeSelect,
    TxDatePicker,
    TxField,
    TxIcon,
    TxListbox,
    TxSelectOptionTemplate,
    TxTabs,
    TxTreeSelect,
  ],
  templateUrl: './report-builder-controls.component.html',
  styleUrl: './report-builder-controls.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportBuilderControlsComponent {
  private reportBuilderService = inject(ReportBuilderService);
  private txLocaleService = inject(TxLocaleService);

  private metricLabels = translateObjectSignal('metrics', {}, REPORT_BUILDER_SCOPE);
  private breakdownLabels = translateObjectSignal('breakdowns', {}, REPORT_BUILDER_SCOPE);
  private groupLabels = translateObjectSignal('breakdownGroups', {}, REPORT_BUILDER_SCOPE);
  private regionLabels = translateObjectSignal('regions', {}, REPORT_BUILDER_SCOPE);
  private wholeRegionLabels = translateObjectSignal('wholeRegions', {}, REPORT_BUILDER_SCOPE);
  private chartLabels = translateObjectSignal('charts', {}, REPORT_BUILDER_SCOPE);

  protected readonly filters = this.reportBuilderService.filters;
  protected readonly breakdownGroupKeys = REPORT_BREAKDOWN_GROUPS.map((group) => group.key);
  protected readonly period = computed(() => [
    fromDateKey(this.filters.value().from),
    fromDateKey(this.filters.value().to),
  ]);
  protected readonly metricOptions = computed<ReportOption[]>(() =>
    Object.values(ReportMetric).map((metric) => ({
      value: metric,
      label: this.metricLabels()?.[metric] ?? '',
      icon: REPORT_METRIC_ICONS[metric],
    })),
  );
  protected readonly breakdownTree = computed<TxTreeNode[]>(() =>
    REPORT_BREAKDOWN_GROUPS.map((group) => ({
      key: group.key,
      label: this.groupLabels()?.[group.key] ?? '',
      icon: group.icon,
      selectable: false,
      children: group.breakdowns.map((breakdown) => ({
        key: breakdown,
        label: this.breakdownLabels()?.[breakdown] ?? '',
      })),
    })),
  );
  protected readonly scopeOptions = computed<ReportScopeOption[]>(() => {
    const countries = new Intl.DisplayNames(this.txLocaleService.locale().intl, {
      type: 'region',
    });
    return REPORT_SCOPE_REGIONS.map((region) => ({
      name: this.regionLabels()?.[region.key] ?? '',
      places: [
        { code: region.key, label: this.wholeRegionLabels()?.[region.key] ?? '' },
        ...region.countries.map((code) => ({ code, label: countries.of(code) ?? code })),
      ],
    }));
  });
  protected readonly chartTabs = computed<TxTabItem[]>(() =>
    Object.values(ReportChartType).map((chart) => ({
      value: chart,
      label: this.chartLabels()?.[chart] ?? '',
      icon: REPORT_CHART_ICONS[chart],
    })),
  );

  changeMetric(value: unknown): void {
    const metric = Object.values(ReportMetric).find((item) => item === value);
    if (metric) {
      this.reportBuilderService.updateReport({ metric });
    }
  }

  changeBreakdown(value: unknown): void {
    const breakdown = Object.values(ReportBreakdown).find((item) => item === value);
    if (breakdown) {
      this.reportBuilderService.updateReport({ breakdown });
    }
  }

  changeScope(value: unknown): void {
    this.reportBuilderService.updateReport({ scope: typeof value === 'string' ? value : null });
  }

  changePeriod(value: unknown): void {
    if (!Array.isArray(value)) {
      return;
    }
    const [from, to]: unknown[] = value;
    if (from instanceof Date && to instanceof Date) {
      this.reportBuilderService.updateReport({ from: toDateKey(from), to: toDateKey(to) });
    }
  }

  changeChart(value: TxTabValue | undefined): void {
    const chart = Object.values(ReportChartType).find((item) => item === value);
    if (chart) {
      this.reportBuilderService.updateReport({ chart });
    }
  }

  resetReport(): void {
    this.reportBuilderService.resetReport();
  }
}
