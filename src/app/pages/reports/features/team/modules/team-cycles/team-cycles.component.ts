import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxBoxplotChart, TxBoxplotSeries } from '@tectra-ng/charts/boxplot';
import { TxCard } from '@tectra-ng/ui/card';
import { TeamRep, TeamRepCycles } from '@moss-api/team-report';
import { TEAM_CHART_HEIGHT, TEAM_PREVIOUS_COLOR } from '../../data/team-report.data';
import { TEAM_REPORT_SCOPE } from '../../data/team-report-scope.data';

@Component({
  selector: 'moss-team-cycles',
  imports: [TranslocoDirective, TxBoxplotChart, TxCard],
  templateUrl: './team-cycles.component.html',
  styleUrl: './team-cycles.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamCyclesComponent {
  private texts = translateObjectSignal('cycles', {}, TEAM_REPORT_SCOPE);

  readonly reps = input.required<TeamRep[]>();
  readonly cycles = input.required<TeamRepCycles[]>();
  readonly loading = input(false);

  protected readonly height = TEAM_CHART_HEIGHT;
  protected readonly categories = computed(() => this.reps().map((rep) => rep.name.split(' ')[0]));
  protected readonly series = computed<TxBoxplotSeries[]>(() => {
    const cycles = this.reps().map((rep) => this.cycles().find((cycle) => cycle.repId === rep.id));
    return [
      { name: this.texts()['current'] ?? '', data: cycles.map((cycle) => cycle?.current ?? null) },
      {
        name: this.texts()['previous'] ?? '',
        color: TEAM_PREVIOUS_COLOR,
        data: cycles.map((cycle) => cycle?.previous ?? null),
      },
    ];
  });
}
