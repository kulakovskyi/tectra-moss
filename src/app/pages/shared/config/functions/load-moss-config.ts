import { MOSS_CONFIG_URL, MOSS_DEFAULT_CONFIG } from '../data/moss-config.data';
import { MossConfig } from '../types/moss-config.interface';

export async function loadMossConfig(): Promise<MossConfig> {
  try {
    const response = await fetch(MOSS_CONFIG_URL, { cache: 'no-cache' });
    if (!response.ok) {
      return MOSS_DEFAULT_CONFIG;
    }
    const loaded: Partial<MossConfig> = await response.json();
    return {
      ...MOSS_DEFAULT_CONFIG,
      ...loaded,
      api: { ...MOSS_DEFAULT_CONFIG.api, ...loaded.api },
      features: { ...MOSS_DEFAULT_CONFIG.features, ...loaded.features },
    };
  } catch {
    return MOSS_DEFAULT_CONFIG;
  }
}
