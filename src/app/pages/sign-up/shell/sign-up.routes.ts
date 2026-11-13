import { Routes } from '@angular/router';

export const SIGN_UP_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./modules/sign-up-form/sign-up-form.component').then((m) => m.SignUpFormComponent),
  },
];
