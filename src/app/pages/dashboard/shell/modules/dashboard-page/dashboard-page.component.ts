import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxActionTile } from '@tectra-ng/blocks/action-tile';
import { TxMascot } from '@tectra-ng/blocks/mascot';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxCard } from '@tectra-ng/ui/card';
import { MossSessionService } from '@moss-pages/shared/auth';
import { DASHBOARD_SHORTCUTS } from '../../data/dashboard.data';
import { provideDashboardScope } from '../../providers/transloco.provider';

@Component({
  selector: 'moss-dashboard-page',
  imports: [TranslocoDirective, TxActionTile, TxMascot, TxPageHeader, TxCard],
  providers: [provideDashboardScope()],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardPageComponent {
  private mossSessionService = inject(MossSessionService);
  private router = inject(Router);

  protected readonly user = this.mossSessionService.user;
  protected readonly shortcuts = DASHBOARD_SHORTCUTS;

  openShortcut(route: string): void {
    void this.router.navigateByUrl(route);
  }
}
