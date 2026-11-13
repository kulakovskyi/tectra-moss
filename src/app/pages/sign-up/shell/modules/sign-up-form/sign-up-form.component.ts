import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCheckbox } from '@tectra-ng/ui/checkbox';
import { TxField } from '@tectra-ng/ui/field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxMessage } from '@tectra-ng/ui/message';
import { TxPassword } from '@tectra-ng/ui/password';
import { TxScrollToInvalid } from '@tectra-ng/utils/form-validation';
import { MOSS_SIGNED_IN_HOME } from '@moss-pages/shared/auth';
import {
  AUTH_PASSWORD_VALIDATOR,
  AuthFlowService,
  AuthFrameComponent,
} from '@moss-pages/shared/auth-flow';
import { SignUpControls } from '../../types/sign-up.interface';
import { provideSignUpScope } from '../../providers/transloco.provider';

@Component({
  selector: 'moss-sign-up-form',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    TranslocoDirective,
    TxButton,
    TxCheckbox,
    TxField,
    TxInput,
    TxMessage,
    TxPassword,
    TxScrollToInvalid,
    AuthFrameComponent,
  ],
  providers: [provideSignUpScope(), AuthFlowService],
  templateUrl: './sign-up-form.component.html',
  styleUrl: './sign-up-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignUpFormComponent {
  private authFlowService = inject(AuthFlowService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  readonly form = new FormGroup<SignUpControls>({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(80)],
    }),
    company: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(120)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, AUTH_PASSWORD_VALIDATOR],
    }),
    terms: new FormControl(false, { nonNullable: true, validators: [Validators.requiredTrue] }),
  });

  protected readonly isSubmitting = this.authFlowService.isSubmitting;
  protected readonly errorKey = this.authFlowService.errorKey;
  protected readonly fieldErrors = this.authFlowService.fieldErrors;

  signUp(): void {
    const { name, company, email, password } = this.form.getRawValue();
    this.authFlowService
      .signUp({ name, company, email, password })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => void this.router.navigateByUrl(MOSS_SIGNED_IN_HOME));
  }
}
