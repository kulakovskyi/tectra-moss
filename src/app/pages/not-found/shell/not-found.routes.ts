import { Routes } from '@angular/router';

export const NOT_FOUND_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./modules/not-found-screen/not-found-screen.component').then(
        (m) => m.NotFoundScreenComponent,
      ),
  },
];
