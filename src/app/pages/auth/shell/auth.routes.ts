import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './modules/auth-layout/auth-layout.component';

export const AUTH_ROUTES: Routes = [
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'dashboard',
        loadChildren: () => import('@moss-pages/dashboard/shell').then((m) => m.DASHBOARD_ROUTES),
      },
      { path: '**', redirectTo: '' },
    ],
  },
];
