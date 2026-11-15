import { Injectable, inject } from '@angular/core';
import { injectStorage } from '@tectra-ng/utils/filter-state';
import { Observable, defer, map, shareReplay, switchMap } from 'rxjs';
import { MockBackendService } from '@moss-api/shared/http';
import { SessionTokenService } from '@moss-api/shared/session';
import { AccountApiService } from './account-api.service';
import { AccountSession, SessionsSignedOut } from '../dto/account-session.dto';
import {
  TwoFactorBackupCodes,
  TwoFactorConfirmation,
  TwoFactorSetup,
  TwoFactorStatus,
} from '../dto/two-factor.dto';
import type { AccountMockStore } from '../data/account-mock-store.data';

@Injectable({ providedIn: 'root' })
export class AccountMockApiService extends AccountApiService {
  private mockBackendService = inject(MockBackendService);
  private sessionTokenService = inject(SessionTokenService);
  private storage = injectStorage('local');
  private readonly store = defer(() => import('../data/account-mock-store.data')).pipe(
    map(
      (data) =>
        new data.AccountMockStore(this.mockBackendService, this.storage, () =>
          this.sessionTokenService.value(),
        ),
    ),
    shareReplay(1),
  );

  listSessions(): Observable<AccountSession[]> {
    return this.answer((store) => store.listSessions());
  }

  signOutSession(id: string): Observable<void> {
    return this.answer((store) => store.signOutSession(id));
  }

  signOutOtherSessions(): Observable<SessionsSignedOut> {
    return this.answer((store) => store.signOutOtherSessions());
  }

  getTwoFactor(): Observable<TwoFactorStatus> {
    return this.answer((store) => store.getTwoFactor());
  }

  startTwoFactorSetup(): Observable<TwoFactorSetup> {
    return this.answer((store) => store.startTwoFactorSetup());
  }

  confirmTwoFactorSetup(confirmation: TwoFactorConfirmation): Observable<TwoFactorBackupCodes> {
    return this.answer((store) => store.confirmTwoFactorSetup(confirmation));
  }

  regenerateBackupCodes(): Observable<TwoFactorBackupCodes> {
    return this.answer((store) => store.regenerateBackupCodes());
  }

  disableTwoFactor(): Observable<TwoFactorStatus> {
    return this.answer((store) => store.disableTwoFactor());
  }

  private answer<T>(answer: (store: AccountMockStore) => T): Observable<T> {
    return this.store.pipe(
      switchMap((store) => this.mockBackendService.respond(() => answer(store))),
    );
  }
}
