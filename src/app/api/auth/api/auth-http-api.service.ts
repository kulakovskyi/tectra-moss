import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { AuthApiService } from './auth-api.service';
import {
  AuthSession,
  AvatarDraft,
  DemoAccount,
  EmailChangeConfirmation,
  EmailChangeRequested,
  PasswordChangeDraft,
  PasswordChanged,
  PasswordResetDraft,
  PasswordResetRequested,
  ProfileDraft,
  SessionUser,
  SignInCredentials,
  SignInResult,
  SignUpDraft,
  TwoFactorVerification,
} from '../dto/auth.dto';

@Injectable({ providedIn: 'root' })
export class AuthHttpApiService extends AuthApiService {
  private httpClient = inject(HttpClient);
  private route = 'auth';

  signIn(credentials: SignInCredentials): Observable<SignInResult> {
    return this.httpClient.post<SignInResult>(`${this.route}/sign-in`, credentials);
  }

  verifyTwoFactor(verification: TwoFactorVerification): Observable<AuthSession> {
    return this.httpClient.post<AuthSession>(`${this.route}/two-factor`, verification);
  }

  signUp(draft: SignUpDraft): Observable<AuthSession> {
    return this.httpClient.post<AuthSession>(`${this.route}/sign-up`, draft);
  }

  requestPasswordReset(email: string): Observable<PasswordResetRequested> {
    return this.httpClient.post<PasswordResetRequested>(`${this.route}/password-reset`, { email });
  }

  resetPassword(draft: PasswordResetDraft): Observable<void> {
    return this.httpClient.put<void>(`${this.route}/password-reset`, draft);
  }

  getCurrentUser(): Observable<SessionUser> {
    return this.httpClient.get<SessionUser>(`${this.route}/me`).pipe(retryHttpReads());
  }

  updateProfile(draft: ProfileDraft): Observable<SessionUser> {
    return this.httpClient.patch<SessionUser>(`${this.route}/me`, draft);
  }

  updateAvatar(draft: AvatarDraft): Observable<SessionUser> {
    return this.httpClient.put<SessionUser>(`${this.route}/me/avatar`, draft);
  }

  changePassword(draft: PasswordChangeDraft): Observable<PasswordChanged> {
    return this.httpClient.put<PasswordChanged>(`${this.route}/me/password`, draft);
  }

  requestEmailChange(email: string): Observable<EmailChangeRequested> {
    return this.httpClient.post<EmailChangeRequested>(`${this.route}/me/email`, { email });
  }

  confirmEmailChange(confirmation: EmailChangeConfirmation): Observable<SessionUser> {
    return this.httpClient.put<SessionUser>(`${this.route}/me/email`, confirmation);
  }

  signOut(): Observable<void> {
    return this.httpClient.post<void>(`${this.route}/sign-out`, {});
  }

  demoAccounts(): DemoAccount[] {
    return [];
  }
}
