import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxButton } from '@tectra-ng/ui/button';
import { TxInputOtp } from '@tectra-ng/ui/input-otp';
import { TxMessage } from '@tectra-ng/ui/message';
import { TxPill } from '@tectra-ng/ui/pill';
import { EmailChangeRequested } from '@moss-api/auth';
import { EMAIL_CODE_LENGTH } from '../../data/profile-email.data';

@Component({
  selector: 'moss-email-code-step',
  imports: [
    ReactiveFormsModule,
    TranslocoDirective,
    TxIcon,
    TxButton,
    TxInputOtp,
    TxMessage,
    TxPill,
  ],
  templateUrl: './email-code-step.component.html',
  styleUrl: './email-code-step.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmailCodeStepComponent {
  protected readonly codeLength = EMAIL_CODE_LENGTH;

  readonly pending = input.required<EmailChangeRequested>();
  readonly code = input.required<FormControl<string>>();
  readonly isExpired = input(false);
  readonly isEndingSoon = input(false);
  readonly canResend = input(false);
  readonly expiresIn = input('');
  readonly resendIn = input('');
  readonly isSendingCode = input(false);
  readonly isConfirmingCode = input(false);

  readonly confirmed = output();
  readonly resent = output();
  readonly editRequested = output();
}
