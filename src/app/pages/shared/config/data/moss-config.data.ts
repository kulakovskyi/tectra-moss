import { MossConfig } from '../types/moss-config.interface';

export const MOSS_DEFAULT_CONFIG: MossConfig = {
  api: { mode: 'mock', baseUrl: '/api', mockLatencyMs: 400 },
};

export const MOSS_CONFIG_URL = '/config.json';

export const MOSS_HEADER_OFFSET = 80;
