import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxChartSeries } from '@tectra-ng/charts/core';
import { TxRadarChart } from '@tectra-ng/charts/radar';
import { TxCard } from '@tectra-ng/ui/card';
import { TeamRep, TeamRepProfile, TeamSkill } from '@moss-api/team-report';
import { TEAM_CHART_HEIGHT, TEAM_SKILL_MAX } from '../../data/team-report.data';
import { TEAM_REPORT_SCOPE } from '../../data/team-report-scope.data';

@Component({
  selector: 'moss-team-skills',
  imports: [TranslocoDirective, TxRadarChart, TxCard],
  templateUrl: './team-skills.component.html',
  styleUrl: './team-skills.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamSkillsComponent {
  private skillLabels = translateObjectSignal('skills.names', {}, TEAM_REPORT_SCOPE);

  readonly reps = input.required<TeamRep[]>();
  readonly profiles = input.required<TeamRepProfile[]>();
  readonly loading = input(false);

  protected readonly height = TEAM_CHART_HEIGHT;
  protected readonly max = TEAM_SKILL_MAX;
  protected readonly categories = computed(() =>
    Object.values(TeamSkill).map((skill) => this.skillLabels()[skill] ?? ''),
  );
  protected readonly series = computed<TxChartSeries[]>(() =>
    this.reps().map((rep) => {
      const skills = this.profiles().find((profile) => profile.repId === rep.id)?.skills ?? [];
      return {
        name: rep.name,
        data: Object.values(TeamSkill).map(
          (skill) => skills.find((item) => item.skill === skill)?.score ?? null,
        ),
      };
    }),
  );
}
