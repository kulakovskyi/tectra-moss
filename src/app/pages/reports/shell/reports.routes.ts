import { Routes } from '@angular/router';

export const REPORTS_ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'sales' },
  {
    path: 'sales',
    title: 'reportsSales',
    loadComponent: () => import('@moss-pages/reports/sales').then((m) => m.SalesReportComponent),
  },
  {
    path: 'pipeline',
    title: 'reportsPipeline',
    loadComponent: () =>
      import('@moss-pages/reports/pipeline').then((m) => m.PipelineReportComponent),
  },
  {
    path: 'team',
    title: 'reportsTeam',
    loadComponent: () => import('@moss-pages/reports/team').then((m) => m.TeamReportComponent),
  },
  {
    path: 'finance',
    title: 'reportsFinance',
    loadComponent: () =>
      import('@moss-pages/reports/finance').then((m) => m.FinanceReportComponent),
  },
  {
    path: 'builder',
    title: 'reportsBuilder',
    loadComponent: () =>
      import('@moss-pages/reports/builder').then((m) => m.ReportBuilderComponent),
  },
];
