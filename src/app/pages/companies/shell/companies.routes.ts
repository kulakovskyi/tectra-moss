import { Routes } from '@angular/router';
import { loadTxFlag } from '@tectra-ng/flags';
import { provideTxFlags, txFlagImages } from '@tectra-ng/ui/country';

export const COMPANIES_ROUTES: Routes = [
  {
    path: '',
    providers: [provideTxFlags(txFlagImages(loadTxFlag))],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('@moss-pages/companies/list').then((m) => m.CompaniesListComponent),
      },
      {
        path: ':id',
        title: 'company',
        loadComponent: () =>
          import('@moss-pages/companies/detail').then((m) => m.CompanyDetailComponent),
      },
    ],
  },
];
