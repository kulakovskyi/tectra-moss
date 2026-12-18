import { Injectable, inject, signal } from '@angular/core';
import { injectStorage } from '@tectra-ng/utils/filter-state';
import { Observable } from 'rxjs';
import { SessionTokenService } from '@moss-api/shared/session';
import {
  apiError,
  unauthorizedError,
  validationError,
  MockBackendService,
} from '@moss-api/shared/http';
import {
  MOCK_ENABLED_TWO_FACTOR_CODE,
  MOCK_TWO_FACTOR_STORAGE_KEY,
  MockTwoFactorRecord,
} from '@moss-api/account';
import { MossRole } from '../dto/moss-role.enum';
import { AuthApiService } from './auth-api.service';
import {
  AuthSession,
  AvatarDraft,
  DemoAccount,
  EmailChangeConfirmation,
  EmailChangeRequested,
  MockAuthUser,
  MockEmailChange,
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
import {
  MOCK_AUTH_USERS_STORAGE_KEY,
  MOCK_EMAIL_CODE_LENGTH,
  MOCK_EMAIL_CODE_TTL_MS,
  MOCK_EMAIL_RESEND_MS,
  MOCK_OTHER_SESSIONS,
  MOCK_PASSWORD_ATTEMPTS,
  createAuthFixtures,
} from '../data/auth-fixtures.data';

@Injectable({ providedIn: 'root' })
export class AuthMockApiService extends AuthApiService {
  private mockBackendService = inject(MockBackendService);
  private sessionTokenService = inject(SessionTokenService);
  private storage = injectStorage('local');
  private readonly users = signal<MockAuthUser[]>(this.loadUsers());
  private challenges = new Map<string, string>();
  private resetTokens = new Map<string, string>();
  private emailChanges = new Map<string, MockEmailChange>();
  private passwordFailures = new Map<string, number>();

  signIn(credentials: SignInCredentials): Observable<SignInResult> {
    return this.mockBackendService.respondEssential<SignInResult>(() => {
      const user = this.findUserByEmail(credentials.email);
      if (!user || user.password !== credentials.password) {
        throw unauthorizedError('invalidCredentials');
      }
      if (this.twoFactorCodeOf(user)) {
        const challengeId = this.mockBackendService.nextId('challenge');
        this.challenges.set(challengeId, user.id);
        return { kind: 'twoFactor', challenge: { challengeId, email: user.email } };
      }
      return { kind: 'session', session: this.createSession(user) };
    });
  }

  verifyTwoFactor(verification: TwoFactorVerification): Observable<AuthSession> {
    return this.mockBackendService.respondEssential(() => {
      const userId = this.challenges.get(verification.challengeId);
      const user = this.users().find((item) => item.id === userId);
      if (!user) {
        throw validationError({ code: 'expired' });
      }
      if (this.twoFactorCodeOf(user) !== verification.code) {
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
      const now = this.mockBackendService.now();
      const user: MockAuthUser = {
        id: this.mockBackendService.nextId('user'),
        name: draft.name.trim(),
        email: draft.email.trim().toLowerCase(),
        company: draft.company.trim(),
        role: MossRole.Admin,
        avatar: null,
        passwordChangedAt: now,
        emailVerifiedAt: now,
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
      this.updateUser(userId, {
        password: draft.password,
        passwordChangedAt: this.mockBackendService.now(),
      });
    });
  }

  getCurrentUser(): Observable<SessionUser> {
    return this.mockBackendService.respondEssential(() => this.sessionUser(this.findCurrentUser()));
  }

  updateProfile(draft: ProfileDraft): Observable<SessionUser> {
    return this.mockBackendService.respond(() => {
      const user = this.findCurrentUser();
      const name = draft.name.trim();
      if (!name) {
        throw validationError({ name: 'required' });
      }
      return this.sessionUser(this.updateUser(user.id, { name, company: draft.company.trim() }));
    });
  }

  updateAvatar(draft: AvatarDraft): Observable<SessionUser> {
    return this.mockBackendService.respond(() => {
      const user = this.findCurrentUser();
      return this.sessionUser(this.updateUser(user.id, { avatar: draft.image }));
    });
  }

  changePassword(draft: PasswordChangeDraft): Observable<PasswordChanged> {
    return this.mockBackendService.respond(() => {
      const user = this.findCurrentUser();
      const failures = this.passwordFailures.get(user.id) ?? 0;
      if (failures >= MOCK_PASSWORD_ATTEMPTS) {
        throw apiError(429, 'tooManyAttempts');
      }
      if (user.password !== draft.currentPassword) {
        this.passwordFailures.set(user.id, failures + 1);
        throw validationError({ currentPassword: 'invalid' });
      }
      if (draft.newPassword === draft.currentPassword) {
        throw validationError({ newPassword: 'sameAsCurrent' });
      }
      this.passwordFailures.delete(user.id);
      const changedAt = this.mockBackendService.now();
      this.updateUser(user.id, { password: draft.newPassword, passwordChangedAt: changedAt });
      return { changedAt, sessionsEnded: MOCK_OTHER_SESSIONS, notificationEmail: user.email };
    });
  }

  requestEmailChange(email: string): Observable<EmailChangeRequested> {
    return this.mockBackendService.respond(() => {
      const user = this.findCurrentUser();
      const normalized = email.trim().toLowerCase();
      if (normalized === user.email) {
        throw validationError({ email: 'same' });
      }
      if (this.findUserByEmail(normalized)) {
        throw validationError({ email: 'taken' });
      }
      const now = Date.now();
      const pending = this.emailChanges.get(user.id);
      if (pending && pending.email === normalized && pending.resendAt > now) {
        throw apiError(429, 'resendTooSoon');
      }
      const change: MockEmailChange = {
        userId: user.id,
        email: normalized,
        code: createCode(),
        expiresAt: now + MOCK_EMAIL_CODE_TTL_MS,
        resendAt: now + MOCK_EMAIL_RESEND_MS,
      };
      this.emailChanges.set(user.id, change);
      return {
        email: change.email,
        expiresAt: new Date(change.expiresAt).toISOString(),
        resendAt: new Date(change.resendAt).toISOString(),
        previewCode: change.code,
      };
    });
  }

  confirmEmailChange(confirmation: EmailChangeConfirmation): Observable<SessionUser> {
    return this.mockBackendService.respond(() => {
      const user = this.findCurrentUser();
      const change = this.emailChanges.get(user.id);
      if (!change || change.expiresAt < Date.now()) {
        throw validationError({ code: 'expired' });
      }
      if (change.code !== confirmation.code) {
        throw validationError({ code: 'invalid' });
      }
      if (this.findUserByEmail(change.email)) {
        throw validationError({ email: 'taken' });
      }
      this.emailChanges.delete(user.id);
      return this.sessionUser(
        this.updateUser(user.id, {
          email: change.email,
          emailVerifiedAt: this.mockBackendService.now(),
        }),
      );
    });
  }

  signOut(): Observable<void> {
    return this.mockBackendService.respondEssential(() => undefined);
  }

  demoAccounts(): DemoAccount[] {
    return this.users()
      .filter((user) => user.demo)
      .map((user) => ({
        name: user.name,
        email: user.email,
        password: user.password,
        role: user.role,
        twoFactorCode: this.twoFactorCodeOf(user),
      }));
  }

  private createSession(user: MockAuthUser): AuthSession {
    return { token: `mock.${user.id}`, user: this.sessionUser(user) };
  }

  private findCurrentUser(): MockAuthUser {
    const userId = this.sessionTokenService.value()?.replace(/^mock\./, '');
    const user = this.users().find((item) => item.id === userId);
    if (!user) {
      throw unauthorizedError();
    }
    return user;
  }

  private findUserByEmail(email: string): MockAuthUser | undefined {
    const normalized = email.trim().toLowerCase();
    return this.users().find((user) => user.email === normalized);
  }

  private updateUser(userId: string, patch: Partial<MockAuthUser>): MockAuthUser {
    const users = this.users().map((user) => (user.id === userId ? { ...user, ...patch } : user));
    this.saveUsers(users);
    return users.find((user) => user.id === userId) ?? this.findCurrentUser();
  }

  private loadUsers(): MockAuthUser[] {
    try {
      const stored = this.storage.getItem(MOCK_AUTH_USERS_STORAGE_KEY);
      return stored
        ? (JSON.parse(stored) as MockAuthUser[]).map((user) => ({
            ...user,
            avatar: user.avatar ?? null,
            passwordChangedAt: user.passwordChangedAt ?? null,
            emailVerifiedAt: user.emailVerifiedAt ?? null,
          }))
        : createAuthFixtures();
    } catch {
      return createAuthFixtures();
    }
  }

  private saveUsers(users: MockAuthUser[]): void {
    this.users.set(users);
    this.storage.setItem(MOCK_AUTH_USERS_STORAGE_KEY, JSON.stringify(users));
  }

  private sessionUser(user: MockAuthUser): SessionUser {
    return toSessionUser(user, this.twoFactorCodeOf(user));
  }

  private twoFactorCodeOf(user: MockAuthUser): string | null {
    const record = this.readAccountTwoFactor()[user.id];
    if (!record) {
      return user.twoFactorCode;
    }
    return record.enabled ? (user.twoFactorCode ?? MOCK_ENABLED_TWO_FACTOR_CODE) : null;
  }

  private readAccountTwoFactor(): Record<string, MockTwoFactorRecord> {
    try {
      const stored = this.storage.getItem(MOCK_TWO_FACTOR_STORAGE_KEY);
      return stored ? (JSON.parse(stored) as Record<string, MockTwoFactorRecord>) : {};
    } catch {
      return {};
    }
  }
}

function toSessionUser(user: MockAuthUser, twoFactorCode: string | null): SessionUser {
  const { id, name, email, company, role, avatar, passwordChangedAt, emailVerifiedAt } = user;
  return {
    id,
    name,
    email,
    company,
    role,
    avatar,
    twoFactorEnabled: twoFactorCode !== null,
    passwordChangedAt,
    emailVerifiedAt,
  };
}

function createCode(): string {
  const values = globalThis.crypto.getRandomValues(new Uint32Array(MOCK_EMAIL_CODE_LENGTH));
  return Array.from(values, (value) => (value % 10).toString()).join('');
}
