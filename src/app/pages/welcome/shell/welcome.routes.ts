import { Routes } from '@angular/router';

export const WELCOME_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('@moss-pages/welcome/landing').then((m) => m.LandingPageComponent),
  },
];
