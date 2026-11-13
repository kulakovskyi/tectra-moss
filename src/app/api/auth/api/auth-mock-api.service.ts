import { Injectable, inject, signal } from '@angular/core';
import { injectStorage } from '@tectra-ng/utils/filter-state';
import { Observable } from 'rxjs';
import { SessionTokenService } from '@moss-api/shared/session';
import { unauthorizedError, validationError, MockBackendService } from '@moss-api/shared/http';
import { MossRole } from '../dto/moss-role.enum';
import { AuthApiService } from './auth-api.service';
import {
  AuthSession,
  DemoAccount,
  MockAuthUser,
  PasswordResetDraft,
  PasswordResetRequested,
  SessionUser,
  SignInCredentials,
  SignInResult,
  SignUpDraft,
  TwoFactorVerification,
} from '../dto/auth.dto';
import { MOCK_AUTH_USERS_STORAGE_KEY, createAuthFixtures } from '../data/auth-fixtures.data';

@Injectable({ providedIn: 'root' })
export class AuthMockApiService extends AuthApiService {
  private mockBackendService = inject(MockBackendService);
  private sessionTokenService = inject(SessionTokenService);
  private storage = injectStorage('local');
  private readonly users = signal<MockAuthUser[]>(this.loadUsers());
  private challenges = new Map<string, string>();
  private resetTokens = new Map<string, string>();

  signIn(credentials: SignInCredentials): Observable<SignInResult> {
    return this.mockBackendService.respond<SignInResult>(() => {
      const user = this.findUserByEmail(credentials.email);
      if (!user || user.password !== credentials.password) {
        throw unauthorizedError('invalidCredentials');
      }
      if (user.twoFactorCode) {
        const challengeId = this.mockBackendService.nextId('challenge');
        this.challenges.set(challengeId, user.id);
        return { kind: 'twoFactor', challenge: { challengeId, email: user.email } };
      }
      return { kind: 'session', session: this.createSession(user) };
    });
  }

  verifyTwoFactor(verification: TwoFactorVerification): Observable<AuthSession> {
    return this.mockBackendService.respond(() => {
      const userId = this.challenges.get(verification.challengeId);
      const user = this.users().find((item) => item.id === userId);
      if (!user) {
        throw validationError({ code: 'expired' });
      }
      if (user.twoFactorCode !== verification.code) {
        throw validationError({ code: 'invalidCode' });
      }
      this.challenges.delete(verification.challengeId);
      return this.createSession(user);
    });
  }

  signUp(draft: SignUpDraft): Observable<AuthSession> {
    return this.mockBackendService.respond(() => {
      if (this.findUserByEmail(draft.email)) {
        throw validationError({ email: 'taken' });
      }
      const user: MockAuthUser = {
        id: this.mockBackendService.nextId('user'),
        name: draft.name.trim(),
        email: draft.email.trim().toLowerCase(),
        company: draft.company.trim(),
        role: MossRole.Admin,
        password: draft.password,
        twoFactorCode: null,
        demo: false,
      };
      this.saveUsers([...this.users(), user]);
      return this.createSession(user);
    });
  }

  requestPasswordReset(email: string): Observable<PasswordResetRequested> {
    return this.mockBackendService.respond(() => {
      const user = this.findUserByEmail(email);
      if (!user) {
        return { previewUrl: null };
      }
      const token = this.mockBackendService.nextId('reset');
      this.resetTokens.set(token, user.id);
      return { previewUrl: `/reset-password?token=${token}` };
    });
  }

  resetPassword(draft: PasswordResetDraft): Observable<void> {
    return this.mockBackendService.respond(() => {
      const userId = this.resetTokens.get(draft.token);
      if (!userId) {
        throw validationError({ token: 'expired' });
      }
      this.resetTokens.delete(draft.token);
      this.saveUsers(
        this.users().map((user) =>
          user.id === userId ? { ...user, password: draft.password } : user,
        ),
      );
    });
  }

  getCurrentUser(): Observable<SessionUser> {
    return this.mockBackendService.respond(() => {
      const userId = this.sessionTokenService.value()?.replace(/^mock\./, '');
      const user = this.users().find((item) => item.id === userId);
      if (!user) {
        throw unauthorizedError();
      }
      return toSessionUser(user);
    });
  }

  signOut(): Observable<void> {
    return this.mockBackendService.respond(() => undefined);
  }

  demoAccounts(): DemoAccount[] {
    return this.users()
      .filter((user) => user.demo)
      .map(({ name, email, password, role, twoFactorCode }) => ({
        name,
        email,
        password,
        role,
        twoFactorCode,
      }));
  }

  private createSession(user: MockAuthUser): AuthSession {
    return { token: `mock.${user.id}`, user: toSessionUser(user) };
  }

  private findUserByEmail(email: string): MockAuthUser | undefined {
    const normalized = email.trim().toLowerCase();
    return this.users().find((user) => user.email === normalized);
  }

  private loadUsers(): MockAuthUser[] {
    try {
      const stored = this.storage.getItem(MOCK_AUTH_USERS_STORAGE_KEY);
      return stored ? (JSON.parse(stored) as MockAuthUser[]) : createAuthFixtures();
    } catch {
      return createAuthFixtures();
    }
  }

  private saveUsers(users: MockAuthUser[]): void {
    this.users.set(users);
    this.storage.setItem(MOCK_AUTH_USERS_STORAGE_KEY, JSON.stringify(users));
  }
}

function toSessionUser({ id, name, email, company, role }: MockAuthUser): SessionUser {
  return { id, name, email, company, role };
}
