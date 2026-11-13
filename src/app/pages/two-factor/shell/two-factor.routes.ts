import { Routes } from '@angular/router';

export const TWO_FACTOR_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./modules/two-factor-form/two-factor-form.component').then(
        (m) => m.TwoFactorFormComponent,
      ),
  },
];
