import { ChangeDetectionStrategy, Component, DestroyRef, inject, input } from '@angular/core';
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
import { safeReturnUrl, AuthFlowService, AuthFrameComponent } from '@moss-pages/shared/auth-flow';
import { SignInControls } from '../../types/sign-in.interface';
import { provideSignInScope } from '../../providers/transloco.provider';
import { MossFeaturesService } from '@moss-pages/shared/config';

@Component({
  selector: 'moss-sign-in-form',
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
  providers: [provideSignInScope(), AuthFlowService],
  templateUrl: './sign-in-form.component.html',
  styleUrl: './sign-in-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignInFormComponent {
  private authFlowService = inject(AuthFlowService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);
  private mossFeaturesService = inject(MossFeaturesService);

  protected readonly features = this.mossFeaturesService.features;

  readonly returnUrl = input<string>();

  private demoAccount = this.authFlowService.demoAccounts.at(0);

  readonly form = new FormGroup<SignInControls>({
    email: new FormControl(this.demoAccount?.email ?? '', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    password: new FormControl(this.demoAccount?.password ?? '', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    remember: new FormControl(true, { nonNullable: true }),
  });

  protected readonly isSubmitting = this.authFlowService.isSubmitting;
  protected readonly errorKey = this.authFlowService.errorKey;

  signIn(): void {
    const { email, password, remember } = this.form.getRawValue();
    this.authFlowService
      .signIn({ email, password }, remember)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result) => {
        const returnUrl = safeReturnUrl(this.returnUrl());
        if (result.kind === 'twoFactor') {
          void this.router.navigate(['/two-factor'], { queryParams: { returnUrl } });
        } else {
          void this.router.navigateByUrl(returnUrl);
        }
      });
  }
}
