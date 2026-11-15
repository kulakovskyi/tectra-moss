import { Routes } from '@angular/router';

export const INBOX_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./modules/inbox-page/inbox-page.component').then((m) => m.InboxPageComponent),
  },
];
