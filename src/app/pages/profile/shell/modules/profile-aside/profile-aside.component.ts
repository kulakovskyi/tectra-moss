import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { MossSessionService } from '@moss-pages/shared/auth';
import { PROFILE_NAV_LINKS } from '../../data/profile-nav.data';
import { provideProfileScope } from '../../providers/transloco.provider';

@Component({
  selector: 'moss-profile-aside',
  imports: [RouterLink, RouterLinkActive, TranslocoDirective, TxIcon, TxAvatar],
  providers: [provideProfileScope()],
  templateUrl: './profile-aside.component.html',
  styleUrl: './profile-aside.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileAsideComponent {
  private mossSessionService = inject(MossSessionService);

  protected readonly user = this.mossSessionService.user;
  protected readonly links = PROFILE_NAV_LINKS;
}
