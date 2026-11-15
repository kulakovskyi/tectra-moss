import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxChartAnnotation } from '@tectra-ng/charts/core';
import { TxScatterChart, TxScatterSeries } from '@tectra-ng/charts/scatter';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxCard } from '@tectra-ng/ui/card';
import { TeamDeal, TeamRep } from '@moss-api/team-report';
import { chartMoneyFormat } from '@moss-pages/shared/charts';
import { TEAM_CHART_HEIGHT } from '../../data/team-report.data';
import { TEAM_REPORT_SCOPE } from '../../data/team-report-scope.data';

@Component({
  selector: 'moss-team-deals',
  imports: [TranslocoDirective, TxScatterChart, TxCard],
  templateUrl: './team-deals.component.html',
  styleUrl: './team-deals.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamDealsComponent {
  private txLocaleService = inject(TxLocaleService);

  private texts = translateObjectSignal('deals', {}, TEAM_REPORT_SCOPE);

  readonly reps = input.required<TeamRep[]>();
  readonly deals = input.required<TeamDeal[]>();
  readonly currency = input.required<string>();
  readonly loading = input(false);

  protected readonly height = TEAM_CHART_HEIGHT;
  protected readonly series = computed<TxScatterSeries[]>(() =>
    this.reps().map((rep) => ({
      name: rep.name,
      data: this.deals()
        .filter((deal) => deal.repId === rep.id)
        .map((deal) => ({
          x: deal.cycleDays,
          y: deal.amount,
          size: deal.meetings,
          label: deal.company,
        })),
    })),
  );
  protected readonly annotations = computed<TxChartAnnotation[]>(() => {
    const deals = this.deals();
    if (!deals.length) {
      return [];
    }
    const average = deals.reduce((sum, deal) => sum + deal.amount, 0) / deals.length;
    return [{ type: 'y-line', y: average, label: this.texts()['average'] ?? '', tone: 'info' }];
  });
  protected readonly valueFormat = computed(() =>
    chartMoneyFormat(this.txLocaleService.locale().intl, this.currency()),
  );
}
