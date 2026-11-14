import { MS_IN_SECOND } from '@tectra-ng/utils/date';
import { MockBehaviour } from '../types/mock-behaviour.interface';

export const MOCK_BEHAVIOUR_STORAGE_KEY = 'moss.mock';

export const MOCK_SLOW_LATENCY_MS = 3 * MS_IN_SECOND;

export const MOCK_SOMETIMES_FAILURE_RATE = 0.3;

export const MOCK_DEFAULT_BEHAVIOUR: MockBehaviour = {
  speed: 'normal',
  failures: 'none',
  empty: false,
  downAtStart: false,
};
