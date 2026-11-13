import { Injectable, computed, inject, signal } from '@angular/core';
import { MOSS_CONFIG } from '@moss-pages/shared/tokens';
import { MOSS_GUEST_START_ROUTES } from '../data/moss-config.data';
import { MossFeature } from '../types/moss-features.interface';

@Injectable({ providedIn: 'root' })
export class MossFeaturesService {
  private config = inject(MOSS_CONFIG);

  readonly features = signal(this.config.features).asReadonly();
  readonly startRoute = computed(() =>
    this.features().signUp ? MOSS_GUEST_START_ROUTES.signUp : MOSS_GUEST_START_ROUTES.signIn,
  );

  isEnabled(feature: MossFeature): boolean {
    return this.features()[feature];
  }
}
