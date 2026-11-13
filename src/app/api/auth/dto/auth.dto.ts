import { MossRole } from './moss-role.enum';

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  company: string;
  role: MossRole;
  avatar: string | null;
  twoFactorEnabled: boolean;
  passwordChangedAt: string | null;
  emailVerifiedAt: string | null;
}

export interface AuthSession {
  token: string;
  user: SessionUser;
}

export interface SignInCredentials {
  email: string;
  password: string;
}

export interface TwoFactorChallenge {
  challengeId: string;
  email: string;
}

export interface TwoFactorVerification {
  challengeId: string;
  code: string;
}

export type SignInResult =
  { kind: 'session'; session: AuthSession } | { kind: 'twoFactor'; challenge: TwoFactorChallenge };

export interface SignUpDraft {
  name: string;
  company: string;
  email: string;
  password: string;
}

export interface PasswordResetRequested {
  previewUrl: string | null;
}

export interface PasswordResetDraft {
  token: string;
  password: string;
}

export interface DemoAccount {
  name: string;
  email: string;
  password: string;
  role: MossRole;
  twoFactorCode: string | null;
}

export interface ProfileDraft {
  name: string;
  company: string;
}

export interface AvatarDraft {
  image: string | null;
}

export interface PasswordChangeDraft {
  currentPassword: string;
  newPassword: string;
}

export interface PasswordChanged {
  changedAt: string;
  sessionsEnded: number;
  notificationEmail: string;
}

export interface EmailChangeRequested {
  email: string;
  expiresAt: string;
  resendAt: string;
  previewCode: string | null;
}

export interface EmailChangeConfirmation {
  code: string;
}

export interface MockAuthUser extends Omit<SessionUser, 'twoFactorEnabled'> {
  password: string;
  twoFactorCode: string | null;
  demo: boolean;
}

export interface MockEmailChange {
  userId: string;
  email: string;
  code: string;
  expiresAt: number;
  resendAt: number;
}
