import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { Observable, of, switchMap, throwError, timer } from 'rxjs';
import { MOCK_BACKEND_OPTIONS } from '../tokens/mock-backend-options.token';

@Injectable({ providedIn: 'root' })
export class MockBackendService {
  private options = inject(MOCK_BACKEND_OPTIONS);
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private sequence = Date.now();

  respond<T>(answer: () => T): Observable<T> {
    const latency = this.isBrowser ? this.options.latencyMs : 0;
    return timer(latency).pipe(
      switchMap(() => {
        try {
          return of(structuredClone(answer()));
        } catch (error: unknown) {
          return throwError(() => error);
        }
      }),
    );
  }

  nextId(prefix: string): string {
    this.sequence += 1;
    return `${prefix}-${this.sequence.toString(36)}`;
  }

  now(): string {
    return new Date().toISOString();
  }
}
