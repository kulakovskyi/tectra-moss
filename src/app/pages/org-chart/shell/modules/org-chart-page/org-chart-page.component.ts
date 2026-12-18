import { TxSelectButton } from '@tectra-ng/ui/select-button';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxTabItem } from '@tectra-ng/ui/tabs';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { ORG_CHART_ALL_REGIONS, ORG_CHART_REGIONS } from '../../data/org-chart.data';
import { ORG_CHART_SCOPE } from '../../data/org-chart-scope.data';
import { provideOrgChartPageScope } from '../../providers/transloco.provider';
import { OrgChartService } from '../../services/org-chart.service';
import { OrgChartSkeletonComponent } from '../org-chart-skeleton/org-chart-skeleton.component';
import { OrgChartSummaryComponent } from '../org-chart-summary/org-chart-summary.component';
import { OrgChartTreeComponent } from '../org-chart-tree/org-chart-tree.component';

@Component({
  selector: 'moss-org-chart-page',
  imports: [
    TxSelectButton,
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxButton,
    TxMessage,
    TxMessageActions,
    TxSkeleton,
    ErrorMessagePipe,
    OrgChartSkeletonComponent,
    OrgChartSummaryComponent,
    OrgChartTreeComponent,
  ],
  providers: [provideOrgChartPageScope(), OrgChartService],
  templateUrl: './org-chart-page.component.html',
  styleUrl: './org-chart-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrgChartPageComponent {
  private orgChartService = inject(OrgChartService);

  private regionLabels = translateObjectSignal('regionTabs', {}, ORG_CHART_SCOPE);

  protected readonly orgChart = this.orgChartService.orgChart;
  protected readonly team = this.orgChartService.team;
  protected readonly isEmpty = this.orgChartService.isEmpty;
  protected readonly filters = this.orgChartService.filters;
  protected readonly regionTab = computed(
    () => this.filters.value().region ?? ORG_CHART_ALL_REGIONS,
  );
  protected readonly regionTabs = computed<TxTabItem[]>(() =>
    [ORG_CHART_ALL_REGIONS, ...ORG_CHART_REGIONS].map((value) => ({
      value,
      label: this.regionLabels()?.[value] ?? '',
    })),
  );

  changeRegion(value: unknown): void {
    this.orgChartService.changeRegion(ORG_CHART_REGIONS.find((region) => region === value) ?? null);
  }

  reloadOrgChart(): void {
    this.orgChartService.reloadOrgChart();
  }
}
