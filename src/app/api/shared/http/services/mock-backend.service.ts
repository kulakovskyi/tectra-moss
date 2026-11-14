import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { injectStorage } from '@tectra-ng/utils/filter-state';
import { Observable, of, switchMap, throwError, timer } from 'rxjs';
import {
  MOCK_BEHAVIOUR_STORAGE_KEY,
  MOCK_SLOW_LATENCY_MS,
  MOCK_SOMETIMES_FAILURE_RATE,
} from '../data/mock-backend.data';
import { apiError } from '../functions/api-error.functions';
import { readMockBehaviour } from '../functions/read-mock-behaviour';
import { MOCK_BACKEND_OPTIONS } from '../tokens/mock-backend-options.token';
import { MockBehaviour } from '../types/mock-behaviour.interface';

@Injectable({ providedIn: 'root' })
export class MockBackendService {
  private options = inject(MOCK_BACKEND_OPTIONS);
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private storage = injectStorage('session');
  private sequence = Date.now();
  private readonly isDown: boolean;

  readonly behaviour = signal<MockBehaviour>(
    readMockBehaviour(this.storage.getItem(MOCK_BEHAVIOUR_STORAGE_KEY)),
  );

  constructor() {
    this.isDown = this.behaviour().downAtStart;
    if (this.isDown) {
      this.updateBehaviour({ downAtStart: false });
    }
  }

  updateBehaviour(patch: Partial<MockBehaviour>): void {
    this.behaviour.update((behaviour) => ({ ...behaviour, ...patch }));
    this.storage.setItem(MOCK_BEHAVIOUR_STORAGE_KEY, JSON.stringify(this.behaviour()));
  }

  respond<T>(answer: () => T): Observable<T> {
    return this.answer(answer, () => this.shouldFail());
  }

  respondEssential<T>(answer: () => T): Observable<T> {
    return this.answer(answer, () => this.isDown);
  }

  private answer<T>(answer: () => T, fails: () => boolean): Observable<T> {
    const behaviour = this.behaviour();
    const latency = this.isBrowser
      ? behaviour.speed === 'slow'
        ? MOCK_SLOW_LATENCY_MS
        : this.options.latencyMs
      : 0;
    return timer(latency).pipe(
      switchMap(() => {
        try {
          if (this.isBrowser && fails()) {
            throw apiError(503);
          }
          return of(structuredClone(answer()));
        } catch (error: unknown) {
          return throwError(() => error);
        }
      }),
    );
  }

  visibleRows<T>(rows: readonly T[]): readonly T[] {
    return this.behaviour().empty ? [] : rows;
  }

  nextId(prefix: string): string {
    this.sequence += 1;
    return `${prefix}-${this.sequence.toString(36)}`;
  }

  now(): string {
    return new Date().toISOString();
  }

  private shouldFail(): boolean {
    const failures = this.behaviour().failures;
    if (this.isDown || failures === 'always') {
      return true;
    }
    const rate = failures === 'sometimes' ? MOCK_SOMETIMES_FAILURE_RATE : this.options.failureRate;
    return Math.random() < rate;
  }
}
