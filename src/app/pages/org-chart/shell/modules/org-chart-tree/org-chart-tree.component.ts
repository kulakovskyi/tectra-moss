import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import {
  TxOrgChart,
  TxOrgChartLabels,
  orgChartExpandAll,
  orgChartReveal,
  orgChartSearch,
  orgChartToggle,
} from '@tectra-ng/charts/org-chart';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxCard } from '@tectra-ng/ui/card';
import { OrgPerson } from '@moss-api/org-chart';
import {
  ORG_CHART_HEIGHT,
  ORG_CHART_QUOTA_FORMAT,
  ORG_CHART_TOKENS,
} from '../../data/org-chart.data';
import { ORG_CHART_SCOPE } from '../../data/org-chart-scope.data';
import { orgChartNodes } from '../../functions/org-chart-nodes';

@Component({
  selector: 'moss-org-chart-tree',
  imports: [TranslocoDirective, TxCard, TxOrgChart],
  templateUrl: './org-chart-tree.component.html',
  styleUrl: './org-chart-tree.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrgChartTreeComponent {
  private txLocaleService = inject(TxLocaleService);

  private texts = translateObjectSignal('tree', {}, ORG_CHART_SCOPE);
  private roles = translateObjectSignal('roles', {}, ORG_CHART_SCOPE);
  private regions = translateObjectSignal('regions', {}, ORG_CHART_SCOPE);

  readonly people = input.required<OrgPerson[]>();
  readonly loading = input(false);

  protected readonly height = ORG_CHART_HEIGHT;
  protected readonly tokens = ORG_CHART_TOKENS;
  protected readonly nodes = linkedSignal(() =>
    orgChartNodes(this.people(), {
      roles: this.roles() ?? {},
      regions: this.regions() ?? {},
      openRole: this.texts()?.['openRole'] ?? '',
      hiring: this.texts()?.['hiring'] ?? '',
      formatQuota: (value) => this.txLocaleService.formatNumber(value, ORG_CHART_QUOTA_FORMAT),
    }),
  );
  protected readonly query = signal('');
  protected readonly matches = computed(() => orgChartSearch(this.nodes(), this.query()));
  protected readonly labels = computed<Partial<TxOrgChartLabels>>(() => ({
    title: this.texts()?.['title'] ?? '',
    search: this.texts()?.['search'] ?? '',
  }));

  toggleNode(id: string): void {
    this.nodes.update((nodes) => orgChartToggle(nodes, id));
  }

  expandAll(expanded: boolean): void {
    this.nodes.update((nodes) => orgChartExpandAll(nodes, expanded));
  }

  search(query: string): void {
    this.query.set(query);
    this.nodes.update((nodes) => orgChartReveal(nodes, orgChartSearch(nodes, query)));
  }
}
