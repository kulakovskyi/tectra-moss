import { TxIconName } from '@tectra-ng/icons';
import { DashboardActivityKind, DashboardKpiKey } from '@moss-api/dashboard';
import { DashboardShortcut } from '../types/dashboard.interface';

export const DASHBOARD_SHORTCUTS: readonly DashboardShortcut[] = [
  { key: 'contacts', icon: 'address-book', route: '/contacts' },
  { key: 'import', icon: 'upload', route: '/contacts/import' },
  { key: 'reports', icon: 'chart-line', route: '/reports/sales' },
];

export const DASHBOARD_KPI_ICONS: Record<DashboardKpiKey, TxIconName> = {
  [DashboardKpiKey.Revenue]: 'dollar',
  [DashboardKpiKey.NewDeals]: 'briefcase',
  [DashboardKpiKey.WinRate]: 'trophy',
  [DashboardKpiKey.NewContacts]: 'user-plus',
};

export const DASHBOARD_KPI_FORMATS: Record<DashboardKpiKey, Intl.NumberFormatOptions> = {
  [DashboardKpiKey.Revenue]: {
    style: 'currency',
    currencyDisplay: 'narrowSymbol',
    maximumFractionDigits: 0,
  },
  [DashboardKpiKey.NewDeals]: {},
  [DashboardKpiKey.WinRate]: { style: 'percent' },
  [DashboardKpiKey.NewContacts]: {},
};

export const DASHBOARD_CHANGE_FORMAT: Intl.NumberFormatOptions = {
  style: 'percent',
  maximumFractionDigits: 1,
  signDisplay: 'exceptZero',
};

export const DASHBOARD_ACTIVITY_ICONS: Record<DashboardActivityKind, TxIconName> = {
  [DashboardActivityKind.DealWon]: 'trophy',
  [DashboardActivityKind.DealMoved]: 'arrow-right',
  [DashboardActivityKind.Call]: 'phone',
  [DashboardActivityKind.Meeting]: 'calendar',
  [DashboardActivityKind.ContactAdded]: 'user-plus',
  [DashboardActivityKind.InvoicePaid]: 'dollar',
};

export const DASHBOARD_SKELETON_TILES = [1, 2, 3, 4];

export const DASHBOARD_CHART_HEIGHT = 280;
