import { Routes } from '@angular/router';
import { ERROR_ROUTES } from '@moss-pages/error/shell';
import { AuthLayoutComponent } from './modules/auth-layout/auth-layout.component';
import { provideAuthScope } from './providers/transloco.provider';

export const AUTH_ROUTES: Routes = [
  {
    path: 'error',
    title: 'error',
    children: ERROR_ROUTES,
  },
  {
    path: 'not-found',
    title: 'notFound',
    loadChildren: () => import('@moss-pages/not-found/shell').then((m) => m.NOT_FOUND_ROUTES),
  },
  {
    path: 'forbidden',
    title: 'forbidden',
    loadChildren: () => import('@moss-pages/forbidden/shell').then((m) => m.FORBIDDEN_ROUTES),
  },
  {
    path: 'maintenance',
    title: 'maintenance',
    loadChildren: () => import('@moss-pages/maintenance/shell').then((m) => m.MAINTENANCE_ROUTES),
  },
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
        path: 'profile',
        title: 'profile',
        loadChildren: () => import('@moss-pages/profile/shell').then((m) => m.PROFILE_ROUTES),
      },
      {
        path: 'contacts',
        title: 'contacts',
        loadChildren: () => import('@moss-pages/contacts/shell').then((m) => m.CONTACTS_ROUTES),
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
      { path: 'reports', pathMatch: 'full', redirectTo: 'reports/revenue' },
      {
        path: 'reports/revenue',
        title: 'reportsRevenue',
        data: { section: 'reportsRevenue' },
        loadChildren: () =>
          import('@moss-pages/coming-soon/shell').then((m) => m.COMING_SOON_ROUTES),
      },
      {
        path: 'reports/pipeline',
        title: 'reportsPipeline',
        data: { section: 'reportsPipeline' },
        loadChildren: () =>
          import('@moss-pages/coming-soon/shell').then((m) => m.COMING_SOON_ROUTES),
      },
      {
        path: 'reports/activity',
        title: 'reportsActivity',
        data: { section: 'reportsActivity' },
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
      { path: 'settings', pathMatch: 'full', redirectTo: 'settings/workspace' },
      {
        path: 'settings/workspace',
        title: 'settingsWorkspace',
        data: { section: 'settingsWorkspace' },
        loadChildren: () =>
          import('@moss-pages/coming-soon/shell').then((m) => m.COMING_SOON_ROUTES),
      },
      {
        path: 'settings/notifications',
        title: 'settingsNotifications',
        data: { section: 'settingsNotifications' },
        loadChildren: () =>
          import('@moss-pages/coming-soon/shell').then((m) => m.COMING_SOON_ROUTES),
      },
      {
        path: 'settings/integrations',
        title: 'settingsIntegrations',
        data: { section: 'settingsIntegrations' },
        loadChildren: () =>
          import('@moss-pages/coming-soon/shell').then((m) => m.COMING_SOON_ROUTES),
      },
      {
        path: 'system-notices',
        title: 'systemNotices',
        loadChildren: () =>
          import('@moss-pages/system-notices/shell').then((m) => m.SYSTEM_NOTICES_ROUTES),
      },
    ],
  },
  {
    path: '**',
    title: 'notFound',
    loadChildren: () => import('@moss-pages/not-found/shell').then((m) => m.NOT_FOUND_ROUTES),
  },
];
