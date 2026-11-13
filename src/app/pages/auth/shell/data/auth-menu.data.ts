import { AuthMenuSection } from '../types/auth-menu.interface';

export const AUTH_MENU: readonly AuthMenuSection[] = [
  {
    key: 'workspace',
    items: [
      { key: 'dashboard', icon: 'home', route: '/' },
      { key: 'contacts', icon: 'address-book', route: '/contacts' },
      { key: 'companies', icon: 'building', route: '/companies' },
      { key: 'deals', icon: 'objects-column', route: '/deals' },
      { key: 'tasks', icon: 'list-check', route: '/tasks' },
    ],
  },
  {
    key: 'insights',
    items: [{ key: 'reports', icon: 'chart-line', route: '/reports' }],
  },
  {
    key: 'team',
    items: [
      { key: 'users', icon: 'users', route: '/users' },
      { key: 'settings', icon: 'cog', route: '/settings' },
    ],
  },
];
