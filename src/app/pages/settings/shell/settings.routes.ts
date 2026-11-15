import { Routes } from '@angular/router';
import { provideTxBrandIcons } from '@tectra-ng/brand-icons';
import { unsavedChangesGuard } from '@moss-pages/shared/guards';
import { SettingsLayoutComponent } from './modules/settings-layout/settings-layout.component';

export const SETTINGS_ROUTES: Routes = [
  {
    path: '',
    component: SettingsLayoutComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'workspace' },
      {
        path: 'workspace',
        title: 'settingsWorkspace',
        canDeactivate: [unsavedChangesGuard],
        loadComponent: () =>
          import('@moss-pages/settings/workspace').then((m) => m.SettingsWorkspaceComponent),
      },
      {
        path: 'appearance',
        title: 'settingsAppearance',
        loadComponent: () =>
          import('@moss-pages/settings/appearance').then((m) => m.SettingsAppearanceComponent),
      },
      {
        path: 'notifications',
        title: 'settingsNotifications',
        canDeactivate: [unsavedChangesGuard],
        loadComponent: () =>
          import('@moss-pages/settings/notifications').then(
            (m) => m.SettingsNotificationsComponent,
          ),
      },
      {
        path: 'integrations',
        title: 'settingsIntegrations',
        providers: [provideTxBrandIcons()],
        loadComponent: () =>
          import('@moss-pages/settings/integrations').then((m) => m.SettingsIntegrationsComponent),
      },
      {
        path: 'billing',
        title: 'settingsBilling',
        loadComponent: () =>
          import('@moss-pages/settings/billing').then((m) => m.SettingsBillingComponent),
      },
    ],
  },
];
