import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { SECURITY_INTRO_POINTS } from '../../data/profile-security.data';

@Component({
  selector: 'moss-security-intro',
  imports: [TranslocoDirective, TxIcon],
  templateUrl: './security-intro.component.html',
  styleUrl: './security-intro.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SecurityIntroComponent {
  protected readonly points = SECURITY_INTRO_POINTS;
}
