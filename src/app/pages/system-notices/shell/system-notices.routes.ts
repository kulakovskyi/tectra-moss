import { Routes } from '@angular/router';

export const SYSTEM_NOTICES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./modules/system-notices-page/system-notices-page.component').then(
        (m) => m.SystemNoticesPageComponent,
      ),
  },
];
