import { Routes } from '@angular/router';
import { ProfileLayoutComponent } from './modules/profile-layout/profile-layout.component';

export const PROFILE_ROUTES: Routes = [
  {
    path: '',
    component: ProfileLayoutComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
          import('@moss-pages/profile/general').then((m) => m.ProfileGeneralComponent),
      },
      {
        path: 'email',
        title: 'profileEmail',
        loadComponent: () =>
          import('@moss-pages/profile/email').then((m) => m.ProfileEmailComponent),
      },
      {
        path: 'security',
        title: 'profileSecurity',
        loadComponent: () =>
          import('@moss-pages/profile/security').then((m) => m.ProfileSecurityComponent),
      },
      {
        path: 'sessions',
        title: 'profileSessions',
        loadComponent: () =>
          import('@moss-pages/profile/sessions').then((m) => m.ProfileSessionsComponent),
      },
      {
        path: 'password',
        title: 'profilePassword',
        loadComponent: () =>
          import('@moss-pages/profile/password').then((m) => m.ProfilePasswordComponent),
      },
    ],
  },
];
