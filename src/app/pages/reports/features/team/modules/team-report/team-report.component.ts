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
import { TEAM_REPORT_PERIODS } from '../../data/team-report.data';
import { TEAM_REPORT_SCOPE } from '../../data/team-report-scope.data';
import { isTeamReportPeriod } from '../../functions/is-team-report-period';
import { provideTeamReportScope } from '../../providers/transloco.provider';
import { TeamReportService } from '../../services/team-report.service';
import { TeamActivityComponent } from '../team-activity/team-activity.component';
import { TeamCyclesComponent } from '../team-cycles/team-cycles.component';
import { TeamDealsComponent } from '../team-deals/team-deals.component';
import { TeamRankingComponent } from '../team-ranking/team-ranking.component';
import { TeamReportSkeletonComponent } from '../team-report-skeleton/team-report-skeleton.component';
import { TeamSkillsComponent } from '../team-skills/team-skills.component';

@Component({
  selector: 'moss-team-report',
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
    TeamActivityComponent,
    TeamCyclesComponent,
    TeamDealsComponent,
    TeamRankingComponent,
    TeamReportSkeletonComponent,
    TeamSkillsComponent,
  ],
  providers: [provideTeamReportScope(), TeamReportService],
  templateUrl: './team-report.component.html',
  styleUrl: './team-report.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamReportComponent {
  private teamReportService = inject(TeamReportService);

  private periodLabels = translateObjectSignal('periods', {}, TEAM_REPORT_SCOPE);

  protected readonly report = this.teamReportService.report;
  protected readonly teamReport = this.teamReportService.teamReport;
  protected readonly period = this.teamReportService.period;
  protected readonly isEmpty = this.teamReportService.isEmpty;
  protected readonly periodTabs = computed<TxTabItem[]>(() =>
    TEAM_REPORT_PERIODS.map((period) => ({
      value: period,
      label: this.periodLabels()[period] ?? '',
    })),
  );

  changePeriod(value: unknown): void {
    if (isTeamReportPeriod(value)) {
      this.teamReportService.changePeriod(value);
    }
  }

  reloadTeamReport(): void {
    this.teamReportService.reloadTeamReport();
  }
}
