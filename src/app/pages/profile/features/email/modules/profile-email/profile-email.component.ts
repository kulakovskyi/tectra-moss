import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxIcon } from '@tectra-ng/icons';
import { TxButton } from '@tectra-ng/ui/button';
import { TxField } from '@tectra-ng/ui/field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxMessage } from '@tectra-ng/ui/message';
import { TxSteps, TxStepsItem } from '@tectra-ng/ui/stepper';
import { TxScrollToInvalid } from '@tectra-ng/utils/form-validation';
import { defaultIfEmpty } from 'rxjs';
import { ProfileSectionComponent } from '@moss-pages/profile/shared/section';
import { EMAIL_CHANGE_STEPS, EMAIL_CODE_LENGTH } from '../../data/profile-email.data';
import { PROFILE_EMAIL_SCOPE } from '../../data/profile-email-scope.data';
import { provideProfileEmailScope } from '../../providers/transloco.provider';
import { ProfileEmailService } from '../../services/profile-email.service';
import { ProfileEmailControls } from '../../types/profile-email.interface';
import { ProfileEmailStep } from '../../types/profile-email-step.enum';
import { EmailCodeStepComponent } from '../email-code-step/email-code-step.component';
import { EmailCurrentComponent } from '../email-current/email-current.component';
import { EmailEnvelopeSceneComponent } from '../email-envelope-scene/email-envelope-scene.component';

@Component({
  selector: 'moss-profile-email',
  imports: [
    ReactiveFormsModule,
    TranslocoDirective,
    TxPageHeader,
    TxIcon,
    TxButton,
    TxField,
    TxInput,
    TxMessage,
    TxSteps,
    TxScrollToInvalid,
    ProfileSectionComponent,
    EmailCodeStepComponent,
    EmailCurrentComponent,
    EmailEnvelopeSceneComponent,
  ],
  providers: [provideProfileEmailScope(), ProfileEmailService],
  templateUrl: './profile-email.component.html',
  styleUrl: './profile-email.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileEmailComponent {
  private profileEmailService = inject(ProfileEmailService);
  private destroyRef = inject(DestroyRef);
  private stepTexts = translateObjectSignal('change.steps', {}, PROFILE_EMAIL_SCOPE);

  protected readonly ProfileEmailStep = ProfileEmailStep;

  readonly form = new FormGroup<ProfileEmailControls>({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
  });

  readonly code = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.minLength(EMAIL_CODE_LENGTH)],
  });

  private readonly emailValue = toSignal(this.form.controls.email.valueChanges, {
    initialValue: '',
  });
  private readonly codeValue = toSignal(this.code.valueChanges, { initialValue: '' });

  protected readonly user = this.profileEmailService.user;
  protected readonly pending = this.profileEmailService.pending;
  protected readonly changedEmail = this.profileEmailService.changedEmail;
  protected readonly step = this.profileEmailService.step;
  protected readonly errorKey = this.profileEmailService.errorKey;
  protected readonly isSendingCode = this.profileEmailService.isSendingCode;
  protected readonly isConfirmingCode = this.profileEmailService.isConfirmingCode;
  protected readonly isExpired = this.profileEmailService.expiry.isExpired;
  protected readonly isEndingSoon = this.profileEmailService.expiry.isEndingSoon;
  protected readonly canResend = this.profileEmailService.resend.isExpired;
  protected readonly expiresIn = this.profileEmailService.expiresIn;
  protected readonly resendIn = this.profileEmailService.resendIn;
  protected readonly steps = computed<TxStepsItem[]>(() => {
    const texts = this.stepTexts();
    return EMAIL_CHANGE_STEPS.map((key) => ({ label: texts?.[key] ?? '' }));
  });
  protected readonly sceneEmail = computed(
    () =>
      this.changedEmail() ??
      this.pending()?.email ??
      (this.emailValue() || this.user()?.email) ??
      '',
  );
  protected readonly sceneCode = computed(() =>
    this.step() === ProfileEmailStep.Email ? '' : this.codeValue(),
  );

  requestEmailChange(): void {
    this.code.reset();
    this.profileEmailService
      .requestEmailChange(this.form.controls.email.value)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe();
  }

  resendCode(): void {
    const pending = this.pending();
    if (!pending) {
      return;
    }
    this.code.reset();
    this.profileEmailService
      .requestEmailChange(pending.email)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe();
  }

  confirmEmailChange(): void {
    if (this.code.invalid || this.isConfirmingCode()) {
      this.code.markAsTouched();
      return;
    }
    this.profileEmailService
      .confirmEmailChange(this.code.value)
      .pipe(defaultIfEmpty(null), takeUntilDestroyed(this.destroyRef))
      .subscribe((user) => {
        if (!user) {
          this.code.reset();
        }
      });
  }

  editEmail(): void {
    this.code.reset();
    this.profileEmailService.editEmail();
  }

  startNewEmailChange(): void {
    this.code.reset();
    this.form.reset();
    this.profileEmailService.startNewEmailChange();
  }
}
