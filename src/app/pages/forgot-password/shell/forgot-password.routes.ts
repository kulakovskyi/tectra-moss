import { Routes } from '@angular/router';

export const FORGOT_PASSWORD_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./modules/forgot-password-form/forgot-password-form.component').then(
        (m) => m.ForgotPasswordFormComponent,
      ),
  },
];
