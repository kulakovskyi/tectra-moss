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
        path: 'password',
        title: 'profilePassword',
        loadComponent: () =>
          import('@moss-pages/profile/password').then((m) => m.ProfilePasswordComponent),
      },
    ],
  },
];
