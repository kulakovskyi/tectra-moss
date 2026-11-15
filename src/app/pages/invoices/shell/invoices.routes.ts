import { Routes } from '@angular/router';
import { unsavedChangesGuard } from '@moss-pages/shared/guards';

export const INVOICES_ROUTES: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        loadComponent: () =>
          import('@moss-pages/invoices/list').then((m) => m.InvoicesListComponent),
      },
      {
        path: 'new',
        title: 'newQuote',
        canDeactivate: [unsavedChangesGuard],
        loadComponent: () =>
          import('@moss-pages/invoices/quote').then((m) => m.QuoteWizardComponent),
      },
      {
        path: ':id',
        title: 'invoice',
        loadComponent: () =>
          import('@moss-pages/invoices/detail').then((m) => m.InvoiceDetailComponent),
      },
    ],
  },
];
