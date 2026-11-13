import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxMascot } from '@tectra-ng/blocks/mascot';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { MOSS_SIGN_IN_ROUTE, MossSessionService } from '@moss-pages/shared/auth';
import { provideDashboardScope } from '../../providers/transloco.provider';

@Component({
  selector: 'moss-dashboard-page',
  imports: [TranslocoDirective, TxMascot, TxButton, TxCard],
  providers: [provideDashboardScope()],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardPageComponent {
  private mossSessionService = inject(MossSessionService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  protected readonly user = this.mossSessionService.user;

  signOut(): void {
    this.mossSessionService
      .signOut()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => void this.router.navigateByUrl(MOSS_SIGN_IN_ROUTE));
  }
}
