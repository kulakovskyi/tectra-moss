import { MossRole } from './moss-role.enum';

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  company: string;
  role: MossRole;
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

export interface MockAuthUser extends SessionUser {
  password: string;
  twoFactorCode: string | null;
  demo: boolean;
}
