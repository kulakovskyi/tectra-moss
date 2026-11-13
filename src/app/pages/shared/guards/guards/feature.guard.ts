import { inject } from '@angular/core';
import { CanMatchFn } from '@angular/router';
import { MossFeature, MossFeaturesService } from '@moss-pages/shared/config';

export function featureGuard(feature: MossFeature): CanMatchFn {
  return () => inject(MossFeaturesService).isEnabled(feature);
}
