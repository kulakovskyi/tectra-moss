import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxStatTile, TxStatTiles } from '@tectra-ng/ui/stat-tiles';
import { ProjectsSummary } from '@moss-api/projects';

@Component({
  selector: 'moss-projects-summary',
  imports: [TranslocoDirective, TxStatTile, TxStatTiles],
  templateUrl: './projects-summary.component.html',
  styleUrl: './projects-summary.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsSummaryComponent {
  readonly summary = input.required<ProjectsSummary>();

  protected readonly onTrackShare = computed(
    () => (this.summary().onTrack / Math.max(1, this.summary().active)) * 100,
  );
  protected readonly atRiskShare = computed(
    () => (this.summary().atRisk / Math.max(1, this.summary().active)) * 100,
  );
}
