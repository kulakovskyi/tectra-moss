import { Routes } from '@angular/router';

export const SIGN_IN_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./modules/sign-in-form/sign-in-form.component').then((m) => m.SignInFormComponent),
  },
];
