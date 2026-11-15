import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxActionTile } from '@tectra-ng/blocks/action-tile';
import { TxCard } from '@tectra-ng/ui/card';
import { DASHBOARD_SHORTCUTS } from '../../data/dashboard.data';

@Component({
  selector: 'moss-dashboard-shortcuts',
  imports: [TranslocoDirective, TxActionTile, TxCard],
  templateUrl: './dashboard-shortcuts.component.html',
  styleUrl: './dashboard-shortcuts.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardShortcutsComponent {
  private router = inject(Router);

  protected readonly shortcuts = DASHBOARD_SHORTCUTS;

  openShortcut(route: string): void {
    void this.router.navigateByUrl(route);
  }
}
