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
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxCommandPalette, menuPaletteItems } from '@tectra-ng/blocks/command-palette';
import { TxTopbarPreferences } from '@tectra-ng/blocks/topbar-preferences';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxButton } from '@tectra-ng/ui/button';
import { TxMenu, TxMenuItem, TxMenuTrigger } from '@tectra-ng/ui/menu';
import { TxPanelMenuItem } from '@tectra-ng/ui/panel-menu';
import { MOSS_SIGN_IN_ROUTE, MossSessionService } from '@moss-pages/shared/auth';
import { AUTH_SCOPE } from '../../data/auth-scope.data';

@Component({
  selector: 'moss-auth-top-bar',
  imports: [
    TranslocoDirective,
    TxCommandPalette,
    TxTopbarPreferences,
    TxAvatar,
    TxButton,
    TxMenu,
    TxMenuTrigger,
  ],
  templateUrl: './auth-top-bar.component.html',
  styleUrl: './auth-top-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthTopBarComponent {
  private mossSessionService = inject(MossSessionService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);
  private topBarTexts = translateObjectSignal('topBar', {}, AUTH_SCOPE);

  readonly menu = input.required<TxPanelMenuItem[]>();

  protected readonly user = this.mossSessionService.user;
  protected readonly paletteItems = computed(() => menuPaletteItems(this.menu()));
  protected readonly userMenu = computed<TxMenuItem[]>(() => {
    const texts = this.topBarTexts();
    return [
      { label: this.user()?.email ?? '', disabled: true },
      { separator: true },
      { label: texts?.['settings'] ?? '', icon: 'cog', routerLink: '/settings' },
      { label: texts?.['signOut'] ?? '', icon: 'sign-out', command: () => this.signOut() },
    ];
  });

  signOut(): void {
    this.mossSessionService
      .signOut()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => void this.router.navigateByUrl(MOSS_SIGN_IN_ROUTE));
  }
}
