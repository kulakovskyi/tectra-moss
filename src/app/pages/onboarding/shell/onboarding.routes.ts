import { Routes } from '@angular/router';

export const ONBOARDING_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./modules/onboarding-page/onboarding-page.component').then(
        (m) => m.OnboardingPageComponent,
      ),
  },
];
