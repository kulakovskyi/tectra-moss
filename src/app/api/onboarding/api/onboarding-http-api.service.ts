import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { OnboardingApiService } from './onboarding-api.service';
import { OnboardingProgress, OnboardingStepPatch } from '../dto/onboarding.dto';
import { OnboardingStepId } from '../dto/onboarding-step-id.enum';

@Injectable({ providedIn: 'root' })
export class OnboardingHttpApiService extends OnboardingApiService {
  private httpClient = inject(HttpClient);
  private route = 'onboarding';

  getOnboarding(): Observable<OnboardingProgress> {
    return this.httpClient.get<OnboardingProgress>(this.route).pipe(retryHttpReads());
  }

  updateOnboardingStep(
    id: OnboardingStepId,
    patch: OnboardingStepPatch,
  ): Observable<OnboardingProgress> {
    return this.httpClient.patch<OnboardingProgress>(`${this.route}/steps/${id}`, patch);
  }

  resetOnboarding(): Observable<OnboardingProgress> {
    return this.httpClient.post<OnboardingProgress>(`${this.route}/reset`, {});
  }
}
