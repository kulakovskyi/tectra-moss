import { Routes } from '@angular/router';

export const FORBIDDEN_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./modules/forbidden-screen/forbidden-screen.component').then(
        (m) => m.ForbiddenScreenComponent,
      ),
  },
];
