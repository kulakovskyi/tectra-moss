import { Routes } from '@angular/router';

export const ORG_CHART_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./modules/org-chart-page/org-chart-page.component').then(
        (m) => m.OrgChartPageComponent,
      ),
  },
];
