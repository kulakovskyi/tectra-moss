import { Observable } from 'rxjs';
import { AccountSession, SessionsSignedOut } from '../dto/account-session.dto';
import {
  TwoFactorBackupCodes,
  TwoFactorConfirmation,
  TwoFactorSetup,
  TwoFactorStatus,
} from '../dto/two-factor.dto';

export abstract class AccountApiService {
  abstract listSessions(): Observable<AccountSession[]>;
  abstract signOutSession(id: string): Observable<void>;
  abstract signOutOtherSessions(): Observable<SessionsSignedOut>;
  abstract getTwoFactor(): Observable<TwoFactorStatus>;
  abstract startTwoFactorSetup(): Observable<TwoFactorSetup>;
  abstract confirmTwoFactorSetup(
    confirmation: TwoFactorConfirmation,
  ): Observable<TwoFactorBackupCodes>;
  abstract regenerateBackupCodes(): Observable<TwoFactorBackupCodes>;
  abstract disableTwoFactor(): Observable<TwoFactorStatus>;
}
