import { Routes } from '@angular/router';
import { signInRedirectGuard, twoFactorGuard, featureGuard } from '@moss-pages/shared/guards';
import { ERROR_ROUTES } from '@moss-pages/error/shell';
import { NotAuthLayoutComponent } from './modules/not-auth-layout/not-auth-layout.component';

export const NOT_AUTH_ROUTES: Routes = [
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
    path: 'maintenance',
    title: 'maintenance',
    loadChildren: () => import('@moss-pages/maintenance/shell').then((m) => m.MAINTENANCE_ROUTES),
  },
  {
    path: '',
    component: NotAuthLayoutComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'home',
        loadChildren: () => import('@moss-pages/welcome/shell').then((m) => m.WELCOME_ROUTES),
      },
      {
        path: 'sign-in',
        title: 'signIn',
        loadChildren: () => import('@moss-pages/sign-in/shell').then((m) => m.SIGN_IN_ROUTES),
      },
      {
        path: 'sign-up',
        title: 'signUp',
        canMatch: [featureGuard('signUp')],
        loadChildren: () => import('@moss-pages/sign-up/shell').then((m) => m.SIGN_UP_ROUTES),
      },
      {
        path: 'forgot-password',
        title: 'forgotPassword',
        loadChildren: () =>
          import('@moss-pages/forgot-password/shell').then((m) => m.FORGOT_PASSWORD_ROUTES),
      },
      {
        path: 'reset-password',
        title: 'resetPassword',
        loadChildren: () =>
          import('@moss-pages/reset-password/shell').then((m) => m.RESET_PASSWORD_ROUTES),
      },
      {
        path: 'two-factor',
        title: 'twoFactor',
        canMatch: [twoFactorGuard],
        loadChildren: () => import('@moss-pages/two-factor/shell').then((m) => m.TWO_FACTOR_ROUTES),
      },
      { path: '**', canActivate: [signInRedirectGuard], children: [] },
    ],
  },
];
