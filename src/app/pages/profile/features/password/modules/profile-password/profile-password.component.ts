import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxField } from '@tectra-ng/ui/field';
import { TxMessage } from '@tectra-ng/ui/message';
import { TxPassword } from '@tectra-ng/ui/password';
import { TxScrollToInvalid } from '@tectra-ng/utils/form-validation';
import { TxValidators } from '@tectra-ng/utils/validators';
import { map } from 'rxjs';
import { AUTH_PASSWORD_VALIDATOR } from '@moss-pages/shared/auth-flow';
import { ProfileSectionComponent } from '@moss-pages/profile/shared/section';
import { passwordRules } from '../../functions/password-rules';
import { passwordStrength } from '../../functions/password-strength';
import { provideProfilePasswordScope } from '../../providers/transloco.provider';
import { ProfilePasswordService } from '../../services/profile-password.service';
import { PasswordSceneState } from '../../types/password-scene-state.type';
import { ProfilePasswordControls } from '../../types/profile-password.interface';
import { PasswordChangedComponent } from '../password-changed/password-changed.component';
import { PasswordLockSceneComponent } from '../password-lock-scene/password-lock-scene.component';
import { PasswordRulesComponent } from '../password-rules/password-rules.component';
import { PasswordStatusComponent } from '../password-status/password-status.component';
import { PasswordStrengthComponent } from '../password-strength/password-strength.component';

@Component({
  selector: 'moss-profile-password',
  imports: [
    ReactiveFormsModule,
    TranslocoDirective,
    TxPageHeader,
    TxButton,
    TxField,
    TxMessage,
    TxPassword,
    TxScrollToInvalid,
    ProfileSectionComponent,
    PasswordChangedComponent,
    PasswordLockSceneComponent,
    PasswordRulesComponent,
    PasswordStatusComponent,
    PasswordStrengthComponent,
  ],
  providers: [provideProfilePasswordScope(), ProfilePasswordService],
  templateUrl: './profile-password.component.html',
  styleUrl: './profile-password.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfilePasswordComponent {
  private profilePasswordService = inject(ProfilePasswordService);
  private destroyRef = inject(DestroyRef);

  readonly form = new FormGroup<ProfilePasswordControls>(
    {
      currentPassword: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
      newPassword: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, AUTH_PASSWORD_VALIDATOR],
      }),
      confirmPassword: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
    },
    {
      validators: TxValidators.matchFields('newPassword', 'confirmPassword', 'passwordMismatch'),
    },
  );

  private readonly value = toSignal(
    this.form.valueChanges.pipe(map(() => this.form.getRawValue())),
    {
      initialValue: this.form.getRawValue(),
    },
  );

  protected readonly user = this.profilePasswordService.user;
  protected readonly isChangingPassword = this.profilePasswordService.isChangingPassword;
  protected readonly errorKey = this.profilePasswordService.errorKey;
  protected readonly result = this.profilePasswordService.result;
  protected readonly rules = computed(() =>
    passwordRules(this.value().newPassword, this.value().currentPassword),
  );
  protected readonly strength = computed(() =>
    passwordStrength(this.rules(), this.value().newPassword),
  );
  protected readonly sceneState = computed<PasswordSceneState>(() => {
    if (this.result()) {
      return 'protected';
    }
    const value = this.value();
    const isReady =
      this.rules().every((rule) => rule.ok) &&
      !!value.currentPassword &&
      value.newPassword === value.confirmPassword;
    return isReady ? 'ready' : 'open';
  });

  changePassword(): void {
    const { currentPassword, newPassword } = this.form.getRawValue();
    this.profilePasswordService
      .changePassword({ currentPassword, newPassword })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.form.reset());
  }

  startNewPasswordChange(): void {
    this.form.reset();
    this.profilePasswordService.startNewPasswordChange();
  }
}
