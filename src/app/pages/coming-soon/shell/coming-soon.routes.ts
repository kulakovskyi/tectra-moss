import { Routes } from '@angular/router';

export const COMING_SOON_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./modules/coming-soon-page/coming-soon-page.component').then(
        (m) => m.ComingSoonPageComponent,
      ),
  },
];
