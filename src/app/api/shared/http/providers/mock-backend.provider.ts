import { Provider } from '@angular/core';
import { MOCK_BACKEND_OPTIONS } from '../tokens/mock-backend-options.token';
import { MockBackendOptions } from '../types/mock-backend-options.interface';

export function provideMockBackend(options: MockBackendOptions): Provider {
  return { provide: MOCK_BACKEND_OPTIONS, useValue: options };
}
