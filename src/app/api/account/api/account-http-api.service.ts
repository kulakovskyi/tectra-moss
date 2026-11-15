import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { AccountApiService } from './account-api.service';
import { AccountSession, SessionsSignedOut } from '../dto/account-session.dto';
import {
  TwoFactorBackupCodes,
  TwoFactorConfirmation,
  TwoFactorSetup,
  TwoFactorStatus,
} from '../dto/two-factor.dto';

@Injectable({ providedIn: 'root' })
export class AccountHttpApiService extends AccountApiService {
  private httpClient = inject(HttpClient);
  private route = 'account';

  listSessions(): Observable<AccountSession[]> {
    return this.httpClient.get<AccountSession[]>(`${this.route}/sessions`).pipe(retryHttpReads());
  }

  signOutSession(id: string): Observable<void> {
    return this.httpClient.delete<void>(`${this.route}/sessions/${id}`);
  }

  signOutOtherSessions(): Observable<SessionsSignedOut> {
    return this.httpClient.delete<SessionsSignedOut>(`${this.route}/sessions`);
  }

  getTwoFactor(): Observable<TwoFactorStatus> {
    return this.httpClient.get<TwoFactorStatus>(`${this.route}/two-factor`).pipe(retryHttpReads());
  }

  startTwoFactorSetup(): Observable<TwoFactorSetup> {
    return this.httpClient.post<TwoFactorSetup>(`${this.route}/two-factor/setup`, {});
  }

  confirmTwoFactorSetup(confirmation: TwoFactorConfirmation): Observable<TwoFactorBackupCodes> {
    return this.httpClient.post<TwoFactorBackupCodes>(
      `${this.route}/two-factor/confirm`,
      confirmation,
    );
  }

  regenerateBackupCodes(): Observable<TwoFactorBackupCodes> {
    return this.httpClient.post<TwoFactorBackupCodes>(`${this.route}/two-factor/backup-codes`, {});
  }

  disableTwoFactor(): Observable<TwoFactorStatus> {
    return this.httpClient.delete<TwoFactorStatus>(`${this.route}/two-factor`);
  }
}
