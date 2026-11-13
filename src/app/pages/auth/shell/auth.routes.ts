import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './modules/auth-layout/auth-layout.component';
import { provideAuthScope } from './providers/transloco.provider';

export const AUTH_ROUTES: Routes = [
  {
    path: '',
    component: AuthLayoutComponent,
    providers: [provideAuthScope()],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'dashboard',
        loadChildren: () => import('@moss-pages/dashboard/shell').then((m) => m.DASHBOARD_ROUTES),
      },
      {
        path: 'contacts',
        title: 'contacts',
        data: { section: 'contacts' },
        loadChildren: () =>
          import('@moss-pages/coming-soon/shell').then((m) => m.COMING_SOON_ROUTES),
      },
      {
        path: 'companies',
        title: 'companies',
        data: { section: 'companies' },
        loadChildren: () =>
          import('@moss-pages/coming-soon/shell').then((m) => m.COMING_SOON_ROUTES),
      },
      {
        path: 'deals',
        title: 'deals',
        data: { section: 'deals' },
        loadChildren: () =>
          import('@moss-pages/coming-soon/shell').then((m) => m.COMING_SOON_ROUTES),
      },
      {
        path: 'tasks',
        title: 'tasks',
        data: { section: 'tasks' },
        loadChildren: () =>
          import('@moss-pages/coming-soon/shell').then((m) => m.COMING_SOON_ROUTES),
      },
      {
        path: 'reports',
        title: 'reports',
        data: { section: 'reports' },
        loadChildren: () =>
          import('@moss-pages/coming-soon/shell').then((m) => m.COMING_SOON_ROUTES),
      },
      {
        path: 'users',
        title: 'users',
        data: { section: 'users' },
        loadChildren: () =>
          import('@moss-pages/coming-soon/shell').then((m) => m.COMING_SOON_ROUTES),
      },
      {
        path: 'settings',
        title: 'settings',
        data: { section: 'settings' },
        loadChildren: () =>
          import('@moss-pages/coming-soon/shell').then((m) => m.COMING_SOON_ROUTES),
      },
      { path: '**', redirectTo: '' },
    ],
  },
];
