import { MockFailures } from './mock-failures.type';
import { MockSpeed } from './mock-speed.type';

export interface MockBehaviour {
  speed: MockSpeed;
  failures: MockFailures;
  empty: boolean;
  downAtStart: boolean;
}
