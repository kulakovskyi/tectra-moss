import { AuthMenuSection } from '../types/auth-menu.interface';

export const AUTH_MENU: readonly AuthMenuSection[] = [
  {
    key: 'workspace',
    items: [
      { key: 'dashboard', icon: 'home', route: '/' },
      { key: 'contacts', icon: 'address-book', route: '/contacts' },
      { key: 'companies', icon: 'building', route: '/companies' },
      { key: 'deals', icon: 'objects-column', route: '/deals' },
      { key: 'tasks', icon: 'list-check', route: '/tasks', badge: 3 },
      { key: 'projects', icon: 'calendar-clock', route: '/projects' },
    ],
  },
  {
    key: 'insights',
    items: [
      {
        key: 'reports',
        icon: 'chart-line',
        children: [
          { key: 'reportsSales', icon: 'chart-line', route: '/reports/sales' },
          { key: 'reportsPipeline', icon: 'filter', route: '/reports/pipeline' },
          { key: 'reportsTeam', icon: 'chart-bar', route: '/reports/team' },
          { key: 'reportsFinance', icon: 'wallet', route: '/reports/finance' },
          { key: 'reportsBuilder', icon: 'sliders-h', route: '/reports/builder' },
        ],
      },
    ],
  },
  {
    key: 'team',
    items: [
      { key: 'users', icon: 'users', route: '/users' },
      { key: 'orgChart', icon: 'sitemap', route: '/org-chart' },
      {
        key: 'settings',
        icon: 'cog',
        children: [
          { key: 'settingsWorkspace', icon: 'sliders-h', route: '/settings/workspace' },
          { key: 'settingsNotifications', icon: 'bell', route: '/settings/notifications' },
          { key: 'settingsIntegrations', icon: 'link', route: '/settings/integrations' },
        ],
      },
    ],
  },
  {
    key: 'system',
    items: [
      { key: 'errorPage', icon: 'exclamation-triangle', route: '/error' },
      { key: 'notFoundPage', icon: 'compass', route: '/not-found' },
      { key: 'forbiddenPage', icon: 'lock', route: '/forbidden' },
      { key: 'maintenancePage', icon: 'wrench', route: '/maintenance' },
      { key: 'systemNoticesPage', icon: 'wifi', route: '/system-notices' },
    ],
  },
];
