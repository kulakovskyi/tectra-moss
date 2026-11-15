import { Routes } from '@angular/router';
import { unsavedChangesGuard } from '@moss-pages/shared/guards';

export const PRODUCTS_ROUTES: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        loadComponent: () =>
          import('@moss-pages/products/list').then((m) => m.ProductsListComponent),
      },
      {
        path: ':id',
        title: 'product',
        canDeactivate: [unsavedChangesGuard],
        loadComponent: () =>
          import('@moss-pages/products/detail').then((m) => m.ProductDetailComponent),
      },
    ],
  },
];
