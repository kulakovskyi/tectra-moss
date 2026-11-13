import { Routes } from '@angular/router';

export const MAINTENANCE_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./modules/maintenance-screen/maintenance-screen.component').then(
        (m) => m.MaintenanceScreenComponent,
      ),
  },
];
