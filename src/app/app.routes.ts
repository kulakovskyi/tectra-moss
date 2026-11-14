import { Routes } from '@angular/router';
import { sessionReachableGuard, signedInGuard } from '@moss-pages/shared/guards';

export const routes: Routes = [
  {
    path: '',
    canMatch: [signedInGuard],
    loadChildren: () => import('@moss-pages/auth/shell').then((m) => m.AUTH_ROUTES),
  },
  {
    path: '',
    canMatch: [sessionReachableGuard],
    loadChildren: () => import('@moss-pages/not-auth/shell').then((m) => m.NOT_AUTH_ROUTES),
  },
];
