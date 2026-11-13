import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  input,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import { TxField } from '@tectra-ng/ui/field';
import { TxInputOtp } from '@tectra-ng/ui/input-otp';
import { TxMessage } from '@tectra-ng/ui/message';
import { MossSessionService } from '@moss-pages/shared/auth';
import { safeReturnUrl, AuthFlowService, AuthFrameComponent } from '@moss-pages/shared/auth-flow';
import { TWO_FACTOR_CODE_LENGTH } from '../../data/two-factor.data';
import { provideTwoFactorScope } from '../../providers/transloco.provider';

@Component({
  selector: 'moss-two-factor-form',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    TranslocoDirective,
    TxButton,
    TxField,
    TxInputOtp,
    TxMessage,
    AuthFrameComponent,
  ],
  providers: [provideTwoFactorScope(), AuthFlowService],
  templateUrl: './two-factor-form.component.html',
  styleUrl: './two-factor-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TwoFactorFormComponent {
  private authFlowService = inject(AuthFlowService);
  private mossSessionService = inject(MossSessionService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  readonly returnUrl = input<string>();

  readonly code = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.minLength(TWO_FACTOR_CODE_LENGTH)],
  });

  protected readonly codeLength = TWO_FACTOR_CODE_LENGTH;
  protected readonly isSubmitting = this.authFlowService.isSubmitting;
  protected readonly errorKey = this.authFlowService.errorKey;
  protected readonly email = computed(() => this.authFlowService.pendingChallenge()?.email ?? '');
  protected readonly demoCode = computed(
    () =>
      this.authFlowService.demoAccounts.find((account) => account.email === this.email())
        ?.twoFactorCode ?? null,
  );

  verifyCode(): void {
    if (this.code.invalid) {
      this.code.markAsTouched();
      return;
    }
    this.authFlowService
      .verifyTwoFactor(this.code.value)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => void this.router.navigateByUrl(safeReturnUrl(this.returnUrl())));
  }

  useAnotherAccount(): void {
    this.mossSessionService.endSession();
  }
}
