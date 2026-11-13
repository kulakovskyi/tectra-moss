import { Observable } from 'rxjs';
import {
  AuthSession,
  DemoAccount,
  PasswordResetDraft,
  PasswordResetRequested,
  SessionUser,
  SignInCredentials,
  SignInResult,
  SignUpDraft,
  TwoFactorVerification,
} from '../dto/auth.dto';

export abstract class AuthApiService {
  abstract signIn(credentials: SignInCredentials): Observable<SignInResult>;
  abstract verifyTwoFactor(verification: TwoFactorVerification): Observable<AuthSession>;
  abstract signUp(draft: SignUpDraft): Observable<AuthSession>;
  abstract requestPasswordReset(email: string): Observable<PasswordResetRequested>;
  abstract resetPassword(draft: PasswordResetDraft): Observable<void>;
  abstract getCurrentUser(): Observable<SessionUser>;
  abstract signOut(): Observable<void>;
  abstract demoAccounts(): DemoAccount[];
}
