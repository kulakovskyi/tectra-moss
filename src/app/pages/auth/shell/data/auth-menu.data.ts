import { AuthMenuSection } from '../types/auth-menu.interface';

export const AUTH_MENU: readonly AuthMenuSection[] = [
  {
    key: 'workspace',
    items: [
      { key: 'dashboard', icon: 'home', route: '/' },
      { key: 'inbox', icon: 'inbox', route: '/inbox' },
      { key: 'contacts', icon: 'address-book', route: '/contacts' },
      { key: 'companies', icon: 'building', route: '/companies' },
      { key: 'deals', icon: 'objects-column', route: '/deals' },
      { key: 'tasks', icon: 'list-check', route: '/tasks', badge: 3 },
      { key: 'calendar', icon: 'calendar', route: '/calendar' },
      { key: 'projects', icon: 'calendar-clock', route: '/projects' },
    ],
  },
  {
    key: 'billing',
    items: [
      { key: 'products', icon: 'box', route: '/products' },
      { key: 'invoices', icon: 'file', route: '/invoices' },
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
      { key: 'developers', icon: 'code', route: '/developers' },
      { key: 'auditLog', icon: 'history', route: '/audit-log' },
      {
        key: 'settings',
        icon: 'cog',
        children: [
          { key: 'settingsWorkspace', icon: 'sliders-h', route: '/settings/workspace' },
          { key: 'settingsAppearance', icon: 'palette', route: '/settings/appearance' },
          { key: 'settingsNotifications', icon: 'bell', route: '/settings/notifications' },
          { key: 'settingsIntegrations', icon: 'link', route: '/settings/integrations' },
          { key: 'settingsBilling', icon: 'credit-card', route: '/settings/billing' },
        ],
      },
    ],
  },
  {
    key: 'support',
    items: [
      { key: 'help', icon: 'question-circle', route: '/help' },
      { key: 'onboarding', icon: 'flag', route: '/onboarding' },
    ],
  },
  {
    key: 'components',
    items: [
      { key: 'componentsForms', icon: 'list', route: '/components/forms' },
      { key: 'componentsButtons', icon: 'bars', route: '/components/buttons' },
      { key: 'componentsData', icon: 'table', route: '/components/data' },
      { key: 'componentsFeedback', icon: 'bell', route: '/components/feedback' },
      { key: 'componentsMedia', icon: 'image', route: '/components/media' },
      { key: 'componentsCharts', icon: 'chart-bar', route: '/components/charts' },
      { key: 'componentsUtilities', icon: 'wrench', route: '/components/utilities' },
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
