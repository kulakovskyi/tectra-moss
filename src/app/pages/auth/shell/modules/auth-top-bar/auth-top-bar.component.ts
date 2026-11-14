import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  input,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxCommandPalette, menuPaletteItems } from '@tectra-ng/blocks/command-palette';
import { TxTopbarPreferences } from '@tectra-ng/blocks/topbar-preferences';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxPanelMenuItem } from '@tectra-ng/ui/panel-menu';
import { TxPopover, TxPopoverTrigger } from '@tectra-ng/ui/popover';
import { TxBreakpoints } from '@tectra-ng/utils/breakpoint';
import { MOSS_SIGN_IN_ROUTE, MossSessionService } from '@moss-pages/shared/auth';
import { TOP_BAR_POPOVER_DT } from '../../data/top-bar.data';
import { AuthAccountMenuComponent } from '../auth-account-menu/auth-account-menu.component';
import { AuthNotificationsComponent } from '../auth-notifications/auth-notifications.component';
import { AuthThemePaletteComponent } from '../auth-theme-palette/auth-theme-palette.component';
import { MossFeaturesService } from '@moss-pages/shared/config';

@Component({
  selector: 'moss-auth-top-bar',
  imports: [
    TranslocoDirective,
    TxCommandPalette,
    TxTopbarPreferences,
    TxAvatar,
    TxPopover,
    TxPopoverTrigger,
    AuthAccountMenuComponent,
    AuthNotificationsComponent,
    AuthThemePaletteComponent,
  ],
  templateUrl: './auth-top-bar.component.html',
  styleUrl: './auth-top-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthTopBarComponent {
  private mossSessionService = inject(MossSessionService);
  private txBreakpoints = inject(TxBreakpoints);
  private mossFeaturesService = inject(MossFeaturesService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  readonly menu = input.required<TxPanelMenuItem[]>();

  protected readonly popoverDt = TOP_BAR_POPOVER_DT;
  protected readonly features = this.mossFeaturesService.features;
  protected readonly user = this.mossSessionService.user;
  protected readonly isCompact = this.txBreakpoints.isTablet;
  protected readonly paletteItems = computed(() => menuPaletteItems(this.menu()));

  signOut(): void {
    this.mossSessionService
      .signOut()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => void this.router.navigateByUrl(MOSS_SIGN_IN_ROUTE));
  }
}
