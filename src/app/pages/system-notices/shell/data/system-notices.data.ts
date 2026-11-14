import { MockFailures, MockSpeed } from '@moss-api/shared/http';
import { TxNetworkState } from '@tectra-ng/blocks/network-status';
import { TxPillTone } from '@tectra-ng/ui/pill';

export const NETWORK_STATE_TONES: Record<TxNetworkState, TxPillTone> = {
  online: 'success',
  offline: 'danger',
  restored: 'info',
};

export const COOKIE_PREVIEW_NAME = 'moss.cookies-preview';

export const DEMO_SPEEDS: readonly MockSpeed[] = ['normal', 'slow'];

export const DEMO_FAILURES: readonly MockFailures[] = ['none', 'sometimes', 'always'];

export const DEMO_ERROR_CONTACT_ROUTE = '/contacts/contact-1';
