import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { PasswordRule } from '../../types/profile-password.interface';

@Component({
  selector: 'moss-password-rules',
  imports: [TranslocoDirective, TxIcon],
  templateUrl: './password-rules.component.html',
  styleUrl: './password-rules.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PasswordRulesComponent {
  readonly rules = input.required<PasswordRule[]>();
}
