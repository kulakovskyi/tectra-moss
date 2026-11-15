import { Injectable, inject, signal } from '@angular/core';
import { injectStorage } from '@tectra-ng/utils/filter-state';
import { Observable } from 'rxjs';
import { MockBackendService, notFoundError } from '@moss-api/shared/http';
import { OnboardingApiService } from './onboarding-api.service';
import { OnboardingProgress, OnboardingStep, OnboardingStepPatch } from '../dto/onboarding.dto';
import { OnboardingStepId } from '../dto/onboarding-step-id.enum';
import {
  MOCK_ONBOARDING_STORAGE_KEY,
  ONBOARDING_STEP_ORDER,
  createEmptyOnboarding,
  createOnboardingFixtures,
} from '../data/onboarding-fixtures.data';
import { isOnboardingStep } from '../functions/is-onboarding-step';

@Injectable({ providedIn: 'root' })
export class OnboardingMockApiService extends OnboardingApiService {
  private mockBackendService = inject(MockBackendService);
  private storage = injectStorage('local');
  private readonly steps = signal<OnboardingStep[]>(this.restoreSteps());

  getOnboarding(): Observable<OnboardingProgress> {
    return this.mockBackendService.respond(() => this.progress());
  }

  updateOnboardingStep(
    id: OnboardingStepId,
    patch: OnboardingStepPatch,
  ): Observable<OnboardingProgress> {
    return this.mockBackendService.respond(() => {
      if (!this.steps().some((step) => step.id === id)) {
        throw notFoundError();
      }
      this.saveSteps(
        this.steps().map((step) =>
          step.id === id
            ? {
                ...step,
                done: patch.done,
                completedAt: patch.done ? this.mockBackendService.now() : null,
              }
            : step,
        ),
      );
      return this.progress();
    });
  }

  resetOnboarding(): Observable<OnboardingProgress> {
    return this.mockBackendService.respond(() => {
      this.saveSteps(createEmptyOnboarding());
      return this.progress();
    });
  }

  private progress(): OnboardingProgress {
    return { steps: [...this.mockBackendService.visibleRows(this.steps())] };
  }

  private saveSteps(steps: OnboardingStep[]): void {
    this.steps.set(steps);
    this.storage.setItem(MOCK_ONBOARDING_STORAGE_KEY, JSON.stringify(steps));
  }

  private restoreSteps(): OnboardingStep[] {
    const stored = this.storage.getItem(MOCK_ONBOARDING_STORAGE_KEY);
    if (stored) {
      try {
        const parsed: unknown = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          const done = new Map(
            parsed
              .filter((item): item is OnboardingStep => isOnboardingStep(item))
              .map((item) => [item.id, item]),
          );
          return ONBOARDING_STEP_ORDER.map(
            (id) => done.get(id) ?? { id, done: false, completedAt: null },
          );
        }
      } catch {
        return createOnboardingFixtures(Date.now());
      }
    }
    return createOnboardingFixtures(Date.now());
  }
}
