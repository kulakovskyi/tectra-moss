import { ApiMode } from '@moss-api/shared/http';
import { MossFeatures } from './moss-features.interface';

export interface MossConfig {
  api: {
    mode: ApiMode;
    baseUrl: string;
    mockLatencyMs: number;
    mockFailureRate: number;
  };
  features: MossFeatures;
}
