import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxField } from '@tectra-ng/ui/field';
import { TxInputOtp } from '@tectra-ng/ui/input-otp';
import { TxMessage } from '@tectra-ng/ui/message';
import { SECURITY_CODE_LENGTH } from '../../data/profile-security.data';

@Component({
  selector: 'moss-security-verify-step',
  imports: [ReactiveFormsModule, TranslocoDirective, TxField, TxInputOtp, TxMessage],
  templateUrl: './security-verify-step.component.html',
  styleUrl: './security-verify-step.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SecurityVerifyStepComponent {
  readonly code = input.required<FormControl<string>>();
  readonly previewCode = input<string | null>(null);

  readonly confirmed = output();

  protected readonly codeLength = SECURITY_CODE_LENGTH;
}
