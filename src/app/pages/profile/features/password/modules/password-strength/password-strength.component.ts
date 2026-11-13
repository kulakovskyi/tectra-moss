import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxPill } from '@tectra-ng/ui/pill';
import { PASSWORD_STRENGTH_SEGMENTS } from '../../data/profile-password.data';
import { PasswordStrength } from '../../types/profile-password.interface';

@Component({
  selector: 'moss-password-strength',
  imports: [TranslocoDirective, TxPill],
  templateUrl: './password-strength.component.html',
  styleUrl: './password-strength.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-tone]': 'strength().tone' },
})
export class PasswordStrengthComponent {
  protected readonly segments = PASSWORD_STRENGTH_SEGMENTS;

  readonly strength = input.required<PasswordStrength>();
}
