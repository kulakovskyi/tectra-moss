import { TxNetworkState } from '@tectra-ng/blocks/network-status';
import { TxPillTone } from '@tectra-ng/ui/pill';

export const NETWORK_STATE_TONES: Record<TxNetworkState, TxPillTone> = {
  online: 'success',
  offline: 'danger',
  restored: 'info',
};

export const COOKIE_PREVIEW_NAME = 'moss.cookies-preview';
