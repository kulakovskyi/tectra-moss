import { MOCK_DEFAULT_BEHAVIOUR } from '../data/mock-backend.data';
import { MockBehaviour } from '../types/mock-behaviour.interface';

export function readMockBehaviour(raw: string | null): MockBehaviour {
  if (!raw) {
    return MOCK_DEFAULT_BEHAVIOUR;
  }
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== 'object') {
      return MOCK_DEFAULT_BEHAVIOUR;
    }
    const stored = value as Record<string, unknown>;
    return {
      speed: stored['speed'] === 'slow' ? 'slow' : 'normal',
      failures:
        stored['failures'] === 'sometimes' || stored['failures'] === 'always'
          ? stored['failures']
          : 'none',
      empty: stored['empty'] === true,
      downAtStart: stored['downAtStart'] === true,
    };
  } catch {
    return MOCK_DEFAULT_BEHAVIOUR;
  }
}
