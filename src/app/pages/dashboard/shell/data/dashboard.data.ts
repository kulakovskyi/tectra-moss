import { DashboardShortcut } from '../types/dashboard.interface';

export const DASHBOARD_SHORTCUTS: readonly DashboardShortcut[] = [
  { key: 'contacts', icon: 'address-book', route: '/contacts' },
  { key: 'deals', icon: 'objects-column', route: '/deals' },
  { key: 'tasks', icon: 'list-check', route: '/tasks' },
];
