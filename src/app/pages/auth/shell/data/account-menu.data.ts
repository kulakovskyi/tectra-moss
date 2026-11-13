import { TectraDeepPartial, TectraPopoverTokens } from '@tectra-ng/themes';
import { AccountMenuLink } from '../types/account-menu-link.interface';

export const ACCOUNT_MENU_LINKS: readonly AccountMenuLink[] = [
  { key: 'profile', icon: 'user', route: '/profile' },
  { key: 'email', icon: 'envelope', route: '/profile/email' },
  { key: 'password', icon: 'key', route: '/profile/password' },
  { key: 'settings', icon: 'cog', route: '/settings' },
];

export const ACCOUNT_POPOVER_DT: TectraDeepPartial<TectraPopoverTokens> = {
  root: { borderRadius: 'var(--tx-radius-md)' },
};
