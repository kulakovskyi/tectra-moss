import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslocoDirective, TranslocoService, translateObjectSignal } from '@jsverse/transloco';
import { chartColor } from '@tectra-ng/charts/core';
import { TxRankChart, TxRankSeries } from '@tectra-ng/charts/rank-line';
import { TxCard } from '@tectra-ng/ui/card';
import { TeamRep, TeamRepStanding } from '@moss-api/team-report';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import { TEAM_RANKING_HEIGHT } from '../../data/team-report.data';
import { TEAM_REPORT_SCOPE } from '../../data/team-report-scope.data';

@Component({
  selector: 'moss-team-ranking',
  imports: [TranslocoDirective, TxRankChart, TxCard],
  templateUrl: './team-ranking.component.html',
  styleUrl: './team-ranking.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamRankingComponent {
  private translocoService = inject(TranslocoService);

  private texts = translateObjectSignal('ranking', {}, TEAM_REPORT_SCOPE);

  readonly reps = input.required<TeamRep[]>();
  readonly standings = input.required<TeamRepStanding[]>();
  readonly loading = input(false);

  protected readonly height = TEAM_RANKING_HEIGHT;
  protected readonly maxRank = computed(() => this.reps().length);
  protected readonly series = computed<TxRankSeries[]>(() => {
    const noteReady = Boolean(this.texts()['note']);
    return this.reps().map((rep, index) => ({
      name: rep.name,
      color: chartColor(index),
      points: (this.standings().find((standing) => standing.repId === rep.id)?.points ?? []).map(
        (point) => ({
          time: point.at,
          rank: point.rank,
          note:
            noteReady && point.wonDeal
              ? this.translocoService.translate(`${MossTranslationScope.TeamReport}.ranking.note`, {
                  company: point.wonDeal,
                })
              : undefined,
        }),
      ),
    }));
  });
}
