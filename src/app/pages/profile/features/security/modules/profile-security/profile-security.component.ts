import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslocoDirective, TranslocoService, translateObjectSignal } from '@jsverse/transloco';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCheckbox } from '@tectra-ng/ui/checkbox';
import { TxConfirmService } from '@tectra-ng/ui/confirm';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxSteps, TxStepsItem } from '@tectra-ng/ui/stepper';
import { Subscription, firstValueFrom } from 'rxjs';
import { ProfileSectionComponent } from '@moss-pages/profile/shared/section';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import { SECURITY_CODE_LENGTH, SECURITY_SETUP_STEPS } from '../../data/profile-security.data';
import { PROFILE_SECURITY_SCOPE } from '../../data/profile-security-scope.data';
import { provideProfileSecurityScope } from '../../providers/transloco.provider';
import { ProfileSecurityService } from '../../services/profile-security.service';
import { ProfileSecurityStep } from '../../types/profile-security-step.enum';
import { SecurityBackupCodesComponent } from '../security-backup-codes/security-backup-codes.component';
import { SecurityIntroComponent } from '../security-intro/security-intro.component';
import { SecurityQrPanelComponent } from '../security-qr-panel/security-qr-panel.component';
import { SecurityScanStepComponent } from '../security-scan-step/security-scan-step.component';
import { SecuritySkeletonComponent } from '../security-skeleton/security-skeleton.component';
import { SecurityStatusComponent } from '../security-status/security-status.component';
import { SecurityVerifyStepComponent } from '../security-verify-step/security-verify-step.component';

@Component({
  selector: 'moss-profile-security',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    TranslocoDirective,
    TxPageHeader,
    TxButton,
    TxCheckbox,
    TxMessage,
    TxMessageActions,
    TxSteps,
    ErrorMessagePipe,
    ProfileSectionComponent,
    SecurityBackupCodesComponent,
    SecurityIntroComponent,
    SecurityQrPanelComponent,
    SecurityScanStepComponent,
    SecuritySkeletonComponent,
    SecurityStatusComponent,
    SecurityVerifyStepComponent,
  ],
  providers: [provideProfileSecurityScope(), ProfileSecurityService],
  templateUrl: './profile-security.component.html',
  styleUrl: './profile-security.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileSecurityComponent {
  private profileSecurityService = inject(ProfileSecurityService);
  private txConfirmService = inject(TxConfirmService);
  private translocoService = inject(TranslocoService);
  private destroyRef = inject(DestroyRef);
  private stepTexts = translateObjectSignal('setup.steps', {}, PROFILE_SECURITY_SCOPE);
  private confirmation: Subscription | null = null;

  readonly code = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.minLength(SECURITY_CODE_LENGTH)],
  });
  readonly codesSaved = new FormControl(false, { nonNullable: true });

  protected readonly ProfileSecurityStep = ProfileSecurityStep;
  protected readonly twoFactor = this.profileSecurityService.twoFactor;
  protected readonly status = this.profileSecurityService.status;
  protected readonly setup = this.profileSecurityService.setup;
  protected readonly step = this.profileSecurityService.step;
  protected readonly backupCodes = this.profileSecurityService.backupCodes;
  protected readonly errorKey = this.profileSecurityService.errorKey;
  protected readonly isStartingSetup = this.profileSecurityService.isStartingSetup;
  protected readonly isConfirmingSetup = this.profileSecurityService.isConfirmingSetup;
  protected readonly isRegeneratingCodes = this.profileSecurityService.isRegeneratingCodes;
  protected readonly isDisabling = this.profileSecurityService.isDisabling;
  protected readonly email = computed(() => this.profileSecurityService.user()?.email ?? '');
  protected readonly codesSavedValue = toSignal(this.codesSaved.valueChanges, {
    initialValue: this.codesSaved.value,
  });
  protected readonly steps = computed<TxStepsItem[]>(() => {
    const texts = this.stepTexts();
    return SECURITY_SETUP_STEPS.map((key) => ({ label: texts?.[key] ?? '' }));
  });
  protected readonly stepIndex = computed(() => {
    const step = this.step();
    return step ? SECURITY_SETUP_STEPS.indexOf(step) : 0;
  });

  reloadTwoFactor(): void {
    this.profileSecurityService.reloadTwoFactor();
  }

  startSetup(): void {
    this.code.reset();
    this.profileSecurityService.startSetup().pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
  }

  showStep(step: ProfileSecurityStep): void {
    this.profileSecurityService.showStep(step);
  }

  cancelSetup(): void {
    this.profileSecurityService.cancelSetup();
  }

  confirmSetup(): void {
    if (this.code.invalid) {
      this.code.markAsTouched();
      return;
    }
    this.confirmation?.unsubscribe();
    this.confirmation = this.profileSecurityService
      .confirmSetup(this.code.value)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.code.reset();
        this.codesSaved.reset();
      });
  }

  finishBackupCodes(): void {
    this.codesSaved.reset();
    this.profileSecurityService.finishBackupCodes();
  }

  confirmRegenerate(): void {
    const key = `${MossTranslationScope.ProfileSecurity}.confirmRegenerate`;
    void this.txConfirmService.dialog({
      title: this.translocoService.translate(`${key}.title`),
      message: this.translocoService.translate(`${key}.message`),
      severity: 'warn',
      icon: 'refresh',
      acceptIcon: 'refresh',
      acceptLabel: this.translocoService.translate(`${key}.accept`),
      rejectLabel: this.translocoService.translate(`${key}.reject`),
      accept: () => {
        this.codesSaved.reset();
        return firstValueFrom(
          this.profileSecurityService
            .regenerateBackupCodes()
            .pipe(takeUntilDestroyed(this.destroyRef)),
        );
      },
    });
  }

  confirmDisable(): void {
    const key = `${MossTranslationScope.ProfileSecurity}.confirmDisable`;
    void this.txConfirmService.dialog({
      title: this.translocoService.translate(`${key}.title`),
      message: this.translocoService.translate(`${key}.message`),
      severity: 'danger',
      icon: 'power-off',
      acceptIcon: 'power-off',
      acceptLabel: this.translocoService.translate(`${key}.accept`),
      rejectLabel: this.translocoService.translate(`${key}.reject`),
      accept: () =>
        firstValueFrom(
          this.profileSecurityService.disableTwoFactor().pipe(takeUntilDestroyed(this.destroyRef)),
        ),
    });
  }
}
