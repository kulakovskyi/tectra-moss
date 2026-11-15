import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { MossSessionService } from '@moss-pages/shared/auth';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { provideDashboardScope } from '../../providers/transloco.provider';
import { DashboardService } from '../../services/dashboard.service';
import { DashboardActivityComponent } from '../dashboard-activity/dashboard-activity.component';
import { DashboardKpisComponent } from '../dashboard-kpis/dashboard-kpis.component';
import { DashboardQuotaComponent } from '../dashboard-quota/dashboard-quota.component';
import { DashboardRevenueComponent } from '../dashboard-revenue/dashboard-revenue.component';
import { DashboardSellersComponent } from '../dashboard-sellers/dashboard-sellers.component';
import { DashboardShortcutsComponent } from '../dashboard-shortcuts/dashboard-shortcuts.component';
import { DashboardSkeletonComponent } from '../dashboard-skeleton/dashboard-skeleton.component';
import { DashboardStagesComponent } from '../dashboard-stages/dashboard-stages.component';

@Component({
  selector: 'moss-dashboard-page',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxButton,
    TxMessage,
    TxMessageActions,
    TxSkeleton,
    ErrorMessagePipe,
    DashboardActivityComponent,
    DashboardKpisComponent,
    DashboardQuotaComponent,
    DashboardRevenueComponent,
    DashboardSellersComponent,
    DashboardShortcutsComponent,
    DashboardSkeletonComponent,
    DashboardStagesComponent,
  ],
  providers: [provideDashboardScope(), DashboardService],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardPageComponent {
  private mossSessionService = inject(MossSessionService);
  private dashboardService = inject(DashboardService);

  protected readonly user = this.mossSessionService.user;
  protected readonly dashboard = this.dashboardService.dashboard;
  protected readonly isEmpty = this.dashboardService.isEmpty;

  reloadDashboard(): void {
    this.dashboardService.reloadDashboard();
  }
}
