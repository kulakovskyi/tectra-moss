import { MossConfig } from '../types/moss-config.interface';

export const MOSS_DEFAULT_CONFIG: MossConfig = {
  api: { mode: 'mock', baseUrl: '/api', mockLatencyMs: 400, mockFailureRate: 0 },
  features: {
    signUp: true,
    commandPalette: true,
    contactsExport: true,
    contactsBulkActions: true,
  },
};

export const MOSS_CONFIG_URL = '/config.json';

export const MOSS_HEADER_OFFSET = 80;

export const MOSS_GUEST_START_ROUTES = {
  signUp: '/sign-up',
  signIn: '/sign-in',
};
