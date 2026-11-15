import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxStatTile, TxStatTiles } from '@tectra-ng/ui/stat-tiles';
import { OrgChartSummary } from '@moss-api/org-chart';

@Component({
  selector: 'moss-org-chart-summary',
  imports: [TranslocoDirective, TxStatTile, TxStatTiles],
  templateUrl: './org-chart-summary.component.html',
  styleUrl: './org-chart-summary.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrgChartSummaryComponent {
  readonly summary = input.required<OrgChartSummary>();
}
