import { InjectionToken } from '@angular/core';
import { MockBackendOptions } from '../types/mock-backend-options.interface';

export const MOCK_BACKEND_OPTIONS = new InjectionToken<MockBackendOptions>('MOCK_BACKEND_OPTIONS', {
  providedIn: 'root',
  factory: () => ({ latencyMs: 0, failureRate: 0 }),
});
