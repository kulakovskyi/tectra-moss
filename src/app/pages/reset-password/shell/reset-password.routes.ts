import { Routes } from '@angular/router';

export const RESET_PASSWORD_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./modules/reset-password-form/reset-password-form.component').then(
        (m) => m.ResetPasswordFormComponent,
      ),
  },
];
