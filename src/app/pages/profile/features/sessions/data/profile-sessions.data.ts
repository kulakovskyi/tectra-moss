import { TxIconName } from '@tectra-ng/icons';
import { TxTableColumn } from '@tectra-ng/ui/table';
import { AccountDeviceKind } from '@moss-api/account';
import { ProfileSessionsColumn } from '../types/profile-sessions-column.enum';

export const PROFILE_SESSIONS_COLUMNS: readonly TxTableColumn[] = [
  {
    field: ProfileSessionsColumn.Device,
    sortable: false,
    cardTitle: true,
    width: '15rem',
    minWidth: '14rem',
  },
  { field: ProfileSessionsColumn.Browser, width: '8rem', minWidth: '7rem' },
  { field: ProfileSessionsColumn.Location, width: '8rem', minWidth: '7rem' },
  {
    field: ProfileSessionsColumn.Ip,
    sortable: false,
    width: '8.5rem',
    minWidth: '8rem',
    hideInCard: true,
  },
  { field: ProfileSessionsColumn.LastActive, width: '8rem', minWidth: '7rem' },
];

export const PROFILE_SESSION_DEVICE_ICONS: Record<AccountDeviceKind, TxIconName> = {
  [AccountDeviceKind.Desktop]: 'desktop',
  [AccountDeviceKind.Laptop]: 'desktop',
  [AccountDeviceKind.Phone]: 'mobile',
  [AccountDeviceKind.Tablet]: 'tablet',
};

export const PROFILE_SESSIONS_INLINE_ACTIONS = 1;

export const PROFILE_SESSIONS_SKELETON_ROWS = 5;

export const PROFILE_SESSIONS_SKELETON_COLUMNS = 5;

export const PROFILE_SESSIONS_SKELETON_FACTS = [1, 2, 3, 4];
