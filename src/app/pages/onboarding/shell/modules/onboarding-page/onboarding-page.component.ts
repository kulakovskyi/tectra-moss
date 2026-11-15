import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  linkedSignal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxConfirmService } from '@tectra-ng/ui/confirm';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxStepValue } from '@tectra-ng/ui/stepper';
import { firstValueFrom } from 'rxjs';
import { OnboardingStep } from '@moss-api/onboarding';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import { provideOnboardingPageScope } from '../../providers/transloco.provider';
import { OnboardingService } from '../../services/onboarding.service';
import { OnboardingGuideComponent } from '../onboarding-guide/onboarding-guide.component';
import { OnboardingSkeletonComponent } from '../onboarding-skeleton/onboarding-skeleton.component';
import { OnboardingStepsComponent } from '../onboarding-steps/onboarding-steps.component';

@Component({
  selector: 'moss-onboarding-page',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxButton,
    TxMessage,
    TxMessageActions,
    ErrorMessagePipe,
    OnboardingGuideComponent,
    OnboardingSkeletonComponent,
    OnboardingStepsComponent,
  ],
  providers: [provideOnboardingPageScope(), OnboardingService],
  templateUrl: './onboarding-page.component.html',
  styleUrl: './onboarding-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OnboardingPageComponent {
  private onboardingService = inject(OnboardingService);
  private txConfirmService = inject(TxConfirmService);
  private translocoService = inject(TranslocoService);
  private destroyRef = inject(DestroyRef);

  protected readonly onboarding = this.onboardingService.onboarding;
  protected readonly steps = this.onboardingService.steps;
  protected readonly doneCount = this.onboardingService.doneCount;
  protected readonly isEmpty = this.onboardingService.isEmpty;
  protected readonly updatingStepId = this.onboardingService.updatingStepId;
  protected readonly isResetting = this.onboardingService.isResetting;
  protected readonly isBusy = computed(() => this.updatingStepId() !== null || this.isResetting());

  protected readonly activeStep = linkedSignal<OnboardingStep[], TxStepValue | undefined>({
    source: this.steps,
    computation: (steps) => (steps.find((step) => !step.done) ?? steps[steps.length - 1])?.id,
  });

  changeActiveStep(value: TxStepValue | undefined): void {
    this.activeStep.set(value);
  }

  reloadOnboarding(): void {
    this.onboardingService.reloadOnboarding();
  }

  toggleStep(step: OnboardingStep): void {
    this.onboardingService.toggleStep(step).pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
  }

  confirmReset(): void {
    void this.txConfirmService.dialog({
      title: this.translate('confirmReset.title'),
      message: this.translate('confirmReset.message'),
      severity: 'warn',
      acceptLabel: this.translate('confirmReset.accept'),
      rejectLabel: this.translate('confirmReset.reject'),
      accept: () => firstValueFrom(this.onboardingService.resetOnboarding()),
    });
  }

  private translate(key: string): string {
    return this.translocoService.translate(`${MossTranslationScope.OnboardingPage}.${key}`);
  }
}
