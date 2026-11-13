import { Observable } from 'rxjs';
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

export abstract class AuthApiService {
  abstract signIn(credentials: SignInCredentials): Observable<SignInResult>;
  abstract verifyTwoFactor(verification: TwoFactorVerification): Observable<AuthSession>;
  abstract signUp(draft: SignUpDraft): Observable<AuthSession>;
  abstract requestPasswordReset(email: string): Observable<PasswordResetRequested>;
  abstract resetPassword(draft: PasswordResetDraft): Observable<void>;
  abstract getCurrentUser(): Observable<SessionUser>;
  abstract updateProfile(draft: ProfileDraft): Observable<SessionUser>;
  abstract updateAvatar(draft: AvatarDraft): Observable<SessionUser>;
  abstract changePassword(draft: PasswordChangeDraft): Observable<PasswordChanged>;
  abstract requestEmailChange(email: string): Observable<EmailChangeRequested>;
  abstract confirmEmailChange(confirmation: EmailChangeConfirmation): Observable<SessionUser>;
  abstract signOut(): Observable<void>;
  abstract demoAccounts(): DemoAccount[];
}
