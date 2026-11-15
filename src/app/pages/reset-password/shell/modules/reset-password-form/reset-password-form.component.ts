import { ChangeDetectionStrategy, Component, DestroyRef, inject, input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import { TxField } from '@tectra-ng/ui/field';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxPassword } from '@tectra-ng/ui/password';
import { TxScrollToInvalid } from '@tectra-ng/utils/form-validation';
import { TxValidators } from '@tectra-ng/utils/validators';
import { MOSS_SIGN_IN_ROUTE } from '@moss-pages/shared/auth';
import {
  AUTH_PASSWORD_VALIDATOR,
  AuthFlowService,
  AuthFrameComponent,
} from '@moss-pages/shared/auth-flow';
import { ResetPasswordControls } from '../../types/reset-password.interface';
import { provideResetPasswordScope } from '../../providers/transloco.provider';

@Component({
  selector: 'moss-reset-password-form',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    TranslocoDirective,
    TxButton,
    TxField,
    TxMessage,
    TxMessageActions,
    TxPassword,
    TxScrollToInvalid,
    AuthFrameComponent,
  ],
  providers: [provideResetPasswordScope(), AuthFlowService],
  templateUrl: './reset-password-form.component.html',
  styleUrl: './reset-password-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResetPasswordFormComponent {
  private authFlowService = inject(AuthFlowService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  readonly token = input<string>();

  readonly form = new FormGroup<ResetPasswordControls>(
    {
      password: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, AUTH_PASSWORD_VALIDATOR],
      }),
      confirm: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    },
    { validators: TxValidators.matchFields('password', 'confirm', 'passwordMismatch') },
  );

  protected readonly isSubmitting = this.authFlowService.isSubmitting;
  protected readonly errorKey = this.authFlowService.errorKey;

  savePassword(token: string): void {
    this.authFlowService
      .resetPassword({ token, password: this.form.controls.password.value })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => void this.router.navigateByUrl(MOSS_SIGN_IN_ROUTE));
  }
}
