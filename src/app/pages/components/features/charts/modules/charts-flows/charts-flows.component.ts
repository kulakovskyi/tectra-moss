import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { translateObjectSignal, TranslocoDirective } from '@jsverse/transloco';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { TxGanttBarLabels, TxGanttChart, TxGanttTask, TxGanttZoom } from '@tectra-ng/charts/gantt';
import { TxOrgChart, TxOrgChartLabels } from '@tectra-ng/charts/org-chart';
import { TxSankeyAlign, TxSankeyChart, TxSankeyLink, TxSankeyNode } from '@tectra-ng/charts/sankey';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxTabs, TxTabValue } from '@tectra-ng/ui/tabs';
import { addDays, startOfDay } from '@tectra-ng/utils/date';
import {
  FLOWS_GANTT_MAX_HEIGHT,
  FLOWS_GANTT_TASKS,
  FLOWS_GANTT_LABELS,
  FLOWS_ORG,
  FLOWS_ORG_HEIGHT,
  FLOWS_SANKEY_ALIGNS,
  FLOWS_SANKEY_LINKS,
  FLOWS_SANKEY_NODES,
} from '../../data/charts-flows.data';
import { GALLERY_CHART_HEIGHT, GALLERY_CHART_SKELETON } from '../../data/gallery-charts.data';
import { GALLERY_CHARTS_SCOPE } from '../../data/gallery-charts-scope.data';
import { orgParentIds } from '../../functions/org-ids';
import { orgMatches } from '../../functions/org-matches';
import { orgNodes } from '../../functions/org-nodes';
import { pickOption } from '../../functions/pick-option';
import { tabItems } from '../../functions/tab-items';

@Component({
  selector: 'moss-charts-flows',
  imports: [
    TranslocoDirective,
    GallerySectionComponent,
    TxGanttChart,
    TxOrgChart,
    TxSankeyChart,
    TxSkeleton,
    TxTabs,
  ],
  templateUrl: './charts-flows.component.html',
  styleUrl: './charts-flows.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartsFlowsComponent {
  private texts = translateObjectSignal('flows', {}, GALLERY_CHARTS_SCOPE);
  private options = translateObjectSignal('options', {}, GALLERY_CHARTS_SCOPE);

  protected readonly height = GALLERY_CHART_HEIGHT;
  protected readonly skeleton = GALLERY_CHART_SKELETON;
  protected readonly ganttMaxHeight = FLOWS_GANTT_MAX_HEIGHT;
  protected readonly orgHeight = FLOWS_ORG_HEIGHT;
  protected readonly today = startOfDay(Date.now());

  protected readonly zoom = signal<TxGanttZoom>('week');
  protected readonly align = signal<TxSankeyAlign>('justify');
  protected readonly collapsed = signal<ReadonlySet<string>>(new Set());
  protected readonly query = signal('');

  protected readonly barLabels = signal<TxGanttBarLabels>('auto');
  protected readonly labelTabs = computed(() =>
    tabItems(FLOWS_GANTT_LABELS, this.options()['barLabelsList']),
  );
  protected readonly alignTabs = computed(() =>
    tabItems(FLOWS_SANKEY_ALIGNS, this.options()['aligns']),
  );
  protected readonly tasks = computed<TxGanttTask[]>(() =>
    FLOWS_GANTT_TASKS.map((task) => ({
      id: task.id,
      label: this.texts()['tasks']?.[task.kind] ?? '',
      group: task.company,
      start: addDays(this.today, task.startDay),
      end: task.milestone ? null : addDays(this.today, task.startDay + task.days),
      progress: task.progress,
      milestone: task.milestone,
    })),
  );
  protected readonly nodes = computed<TxSankeyNode[]>(() =>
    FLOWS_SANKEY_NODES.map((node) => ({ id: node, label: this.texts()['nodes']?.[node] ?? '' })),
  );
  protected readonly links = computed<TxSankeyLink[]>(() =>
    FLOWS_SANKEY_LINKS.map((link) => ({ source: link.from, target: link.to, value: link.deals })),
  );
  protected readonly people = computed(() =>
    orgNodes(FLOWS_ORG, this.collapsed(), {
      roles: this.texts()['roles'] ?? {},
      teams: this.texts()['teams'] ?? {},
      openRole: this.texts()['openRole'] ?? '',
      hiring: this.texts()['hiring'] ?? '',
    }),
  );
  protected readonly matches = computed(() =>
    orgMatches(FLOWS_ORG, this.query(), this.texts()['roles'] ?? {}),
  );
  protected readonly orgLabels = computed<Partial<TxOrgChartLabels>>(() => ({
    title: this.texts()['org']?.['title'] ?? '',
    search: this.texts()['org']?.['search'] ?? '',
  }));

  changeBarLabels(value: TxTabValue | undefined): void {
    const labels = pickOption(FLOWS_GANTT_LABELS, value);
    if (labels) {
      this.barLabels.set(labels);
    }
  }

  changeAlign(value: TxTabValue | undefined): void {
    const align = pickOption(FLOWS_SANKEY_ALIGNS, value);
    if (align) {
      this.align.set(align);
    }
  }

  toggleNode(id: string): void {
    this.collapsed.update((collapsed) => {
      const next = new Set(collapsed);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  searchPeople(query: string): void {
    this.query.set(query);
    if (query) {
      this.collapsed.set(new Set());
    }
  }

  expandAll(expanded: boolean): void {
    this.collapsed.set(new Set(expanded ? [] : orgParentIds(FLOWS_ORG)));
  }
}
