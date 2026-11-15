import { Routes } from '@angular/router';

export const DEALS_ROUTES: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        loadComponent: () => import('@moss-pages/deals/board').then((m) => m.DealsBoardComponent),
      },
      {
        path: ':id',
        title: 'deal',
        loadComponent: () => import('@moss-pages/deals/detail').then((m) => m.DealDetailComponent),
      },
    ],
  },
];
