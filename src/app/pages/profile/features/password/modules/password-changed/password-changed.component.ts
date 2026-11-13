import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxButton } from '@tectra-ng/ui/button';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { PasswordChanged } from '@moss-api/auth';

@Component({
  selector: 'moss-password-changed',
  imports: [TranslocoDirective, TxIcon, TxButton, TxPluralFormPipe],
  templateUrl: './password-changed.component.html',
  styleUrl: './password-changed.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PasswordChangedComponent {
  readonly result = input.required<PasswordChanged>();

  readonly done = output();
}
