import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxTopbarPreferences } from '@tectra-ng/blocks/topbar-preferences';
import { TxIcon } from '@tectra-ng/icons';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxPill } from '@tectra-ng/ui/pill';
import { SessionUser } from '@moss-api/auth';
import { ACCOUNT_MENU_LINKS } from '../../data/account-menu.data';

@Component({
  selector: 'moss-auth-account-menu',
  imports: [RouterLink, TranslocoDirective, TxTopbarPreferences, TxIcon, TxAvatar, TxPill],
  templateUrl: './auth-account-menu.component.html',
  styleUrl: './auth-account-menu.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthAccountMenuComponent {
  protected readonly links = ACCOUNT_MENU_LINKS;

  readonly user = input.required<SessionUser>();
  readonly preferences = input(false);

  readonly navigated = output();
  readonly signedOut = output();
}
