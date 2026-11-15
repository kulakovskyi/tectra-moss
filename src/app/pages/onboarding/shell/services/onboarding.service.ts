import { Injectable, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { translateSignal } from '@jsverse/transloco';
import { TxToastService } from '@tectra-ng/ui/toast';
import { EMPTY, Observable, catchError, finalize, tap } from 'rxjs';
import { OnboardingApiService, OnboardingProgress, OnboardingStep } from '@moss-api/onboarding';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import { ONBOARDING_SCOPE } from '../data/onboarding-scope.data';

@Injectable()
export class OnboardingService {
  private onboardingApiService = inject(OnboardingApiService);
  private apiErrorsService = inject(ApiErrorsService);
  private txToastService = inject(TxToastService);

  private stepDoneToast = translateSignal('toasts.stepDone', {}, ONBOARDING_SCOPE);
  private stepReopenedToast = translateSignal('toasts.stepReopened', {}, ONBOARDING_SCOPE);
  private resetToast = translateSignal('toasts.reset', {}, ONBOARDING_SCOPE);

  readonly onboarding = rxResource({
    stream: () => this.onboardingApiService.getOnboarding(),
  });

  readonly steps = computed(() =>
    this.onboarding.hasValue() ? this.onboarding.value().steps : [],
  );
  readonly doneCount = computed(() => this.steps().filter((step) => step.done).length);
  readonly isComplete = computed(
    () => this.steps().length > 0 && this.doneCount() === this.steps().length,
  );
  readonly isEmpty = computed(() => this.onboarding.hasValue() && !this.steps().length);
  readonly updatingStepId = signal<string | null>(null);
  readonly isResetting = signal(false);

  reloadOnboarding(): void {
    this.onboarding.reload();
  }

  toggleStep(step: OnboardingStep): Observable<OnboardingProgress> {
    this.updatingStepId.set(step.id);
    return this.onboardingApiService.updateOnboardingStep(step.id, { done: !step.done }).pipe(
      tap((progress) => {
        this.onboarding.set(progress);
        this.txToastService.success(step.done ? this.stepReopenedToast() : this.stepDoneToast());
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.updatingStepId.set(null)),
    );
  }

  resetOnboarding(): Observable<OnboardingProgress> {
    this.isResetting.set(true);
    return this.onboardingApiService.resetOnboarding().pipe(
      tap((progress) => {
        this.onboarding.set(progress);
        this.txToastService.success(this.resetToast());
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isResetting.set(false)),
    );
  }
}
