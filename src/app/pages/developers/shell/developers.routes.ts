import { Routes } from '@angular/router';

export const DEVELOPERS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./modules/developers-page/developers-page.component').then(
        (m) => m.DevelopersPageComponent,
      ),
  },
];
