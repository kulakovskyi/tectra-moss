import { ApiMode } from '@moss-api/shared/http';

export interface MossConfig {
  api: {
    mode: ApiMode;
    baseUrl: string;
    mockLatencyMs: number;
  };
}
