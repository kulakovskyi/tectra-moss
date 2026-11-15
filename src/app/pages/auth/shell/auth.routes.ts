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
        path: 'inbox',
        title: 'inbox',
        loadChildren: () => import('@moss-pages/inbox/shell').then((m) => m.INBOX_ROUTES),
      },
      {
        path: 'companies',
        title: 'companies',
        loadChildren: () => import('@moss-pages/companies/shell').then((m) => m.COMPANIES_ROUTES),
      },
      {
        path: 'deals',
        title: 'deals',
        loadChildren: () => import('@moss-pages/deals/shell').then((m) => m.DEALS_ROUTES),
      },
      {
        path: 'tasks',
        title: 'tasks',
        loadChildren: () => import('@moss-pages/tasks/shell').then((m) => m.TASKS_ROUTES),
      },
      {
        path: 'calendar',
        title: 'calendar',
        loadChildren: () => import('@moss-pages/calendar/shell').then((m) => m.CALENDAR_ROUTES),
      },
      {
        path: 'products',
        title: 'products',
        loadChildren: () => import('@moss-pages/products/shell').then((m) => m.PRODUCTS_ROUTES),
      },
      {
        path: 'invoices',
        title: 'invoices',
        loadChildren: () => import('@moss-pages/invoices/shell').then((m) => m.INVOICES_ROUTES),
      },
      {
        path: 'help',
        title: 'help',
        loadChildren: () => import('@moss-pages/help/shell').then((m) => m.HELP_ROUTES),
      },
      {
        path: 'onboarding',
        title: 'onboarding',
        loadChildren: () => import('@moss-pages/onboarding/shell').then((m) => m.ONBOARDING_ROUTES),
      },
      {
        path: 'projects',
        title: 'projects',
        loadChildren: () => import('@moss-pages/projects/shell').then((m) => m.PROJECTS_ROUTES),
      },
      {
        path: 'reports',
        title: 'reports',
        loadChildren: () => import('@moss-pages/reports/shell').then((m) => m.REPORTS_ROUTES),
      },
      {
        path: 'org-chart',
        title: 'orgChart',
        loadChildren: () => import('@moss-pages/org-chart/shell').then((m) => m.ORG_CHART_ROUTES),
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
