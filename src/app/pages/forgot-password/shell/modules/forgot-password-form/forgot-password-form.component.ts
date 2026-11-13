import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import { TxField } from '@tectra-ng/ui/field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxMessage } from '@tectra-ng/ui/message';
import { TxScrollToInvalid } from '@tectra-ng/utils/form-validation';
import { PasswordResetRequested } from '@moss-api/auth';
import { ForgotPasswordControls } from '../../types/forgot-password.interface';
import { provideForgotPasswordScope } from '../../providers/transloco.provider';
import { AuthFlowService, AuthFrameComponent } from '@moss-pages/shared/auth-flow';

@Component({
  selector: 'moss-forgot-password-form',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    TranslocoDirective,
    TxButton,
    TxField,
    TxInput,
    TxMessage,
    TxScrollToInvalid,
    AuthFrameComponent,
  ],
  providers: [provideForgotPasswordScope(), AuthFlowService],
  templateUrl: './forgot-password-form.component.html',
  styleUrl: './forgot-password-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ForgotPasswordFormComponent {
  private authFlowService = inject(AuthFlowService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  readonly form = new FormGroup<ForgotPasswordControls>({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
  });

  protected readonly isSubmitting = this.authFlowService.isSubmitting;
  protected readonly errorKey = this.authFlowService.errorKey;
  protected readonly sent = signal<PasswordResetRequested | null>(null);

  requestLink(): void {
    this.authFlowService
      .requestPasswordReset(this.form.controls.email.value)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((requested) => this.sent.set(requested));
  }

  openPreview(previewUrl: string): void {
    void this.router.navigateByUrl(previewUrl);
  }
}
