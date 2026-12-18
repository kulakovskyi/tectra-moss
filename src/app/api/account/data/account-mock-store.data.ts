import { WritableSignal, signal } from '@angular/core';
import { MOCK_AUTH_USERS_STORAGE_KEY, MockAuthUser, createAuthFixtures } from '@moss-api/auth';
import {
  MockBackendService,
  notFoundError,
  unauthorizedError,
  validationError,
} from '@moss-api/shared/http';
import { AccountSession, SessionsSignedOut } from '../dto/account-session.dto';
import {
  MockTwoFactorRecord,
  TwoFactorBackupCodes,
  TwoFactorConfirmation,
  TwoFactorSetup,
  TwoFactorStatus,
} from '../dto/two-factor.dto';
import {
  MOCK_BACKUP_CODES_TOTAL,
  MOCK_BACKUP_CODE_ALPHABET,
  MOCK_BACKUP_CODE_PART_LENGTH,
  MOCK_BASE32_ALPHABET,
  MOCK_SEEDED_USED_BACKUP_CODES,
  MOCK_TWO_FACTOR_CODE_LENGTH,
  MOCK_TWO_FACTOR_ENABLED_AT,
  MOCK_TWO_FACTOR_ISSUER,
  MOCK_TWO_FACTOR_SECRET_LENGTH,
  MOCK_TWO_FACTOR_STORAGE_KEY,
  createAccountSessions,
} from './account-fixtures.data';

export class AccountMockStore {
  private readonly mockBackendService: MockBackendService;
  private readonly storage: Storage;
  private readonly token: () => string | null;
  private readonly sessions = signal<AccountSession[]>(createAccountSessions(Date.now()));
  private readonly records: WritableSignal<Record<string, MockTwoFactorRecord>>;

  constructor(
    mockBackendService: MockBackendService,
    storage: Storage,
    token: () => string | null,
  ) {
    this.mockBackendService = mockBackendService;
    this.storage = storage;
    this.token = token;
    this.records = signal(this.loadRecords());
  }

  listSessions(): AccountSession[] {
    this.findUserId();
    return [...this.mockBackendService.visibleRows(this.sessions())].sort(
      (a, b) =>
        Number(b.current) - Number(a.current) || b.lastActiveAt.localeCompare(a.lastActiveAt),
    );
  }

  signOutSession(id: string): void {
    this.findUserId();
    const session = this.sessions().find((item) => item.id === id);
    if (!session) {
      throw notFoundError();
    }
    if (session.current) {
      throw validationError({ id: 'current' });
    }
    this.sessions.update((sessions) => sessions.filter((item) => item.id !== id));
  }

  signOutOtherSessions(): SessionsSignedOut {
    this.findUserId();
    const count = this.sessions().filter((session) => !session.current).length;
    this.sessions.update((sessions) => sessions.filter((session) => session.current));
    return { count };
  }

  getTwoFactor(): TwoFactorStatus {
    return toStatus(this.findRecord());
  }

  startTwoFactorSetup(): TwoFactorSetup {
    const userId = this.findUserId();
    const record = this.findRecord();
    if (record.enabled) {
      throw validationError({ twoFactor: 'enabled' });
    }
    const secret = randomText(MOCK_BASE32_ALPHABET, MOCK_TWO_FACTOR_SECRET_LENGTH);
    const code = randomText('0123456789', MOCK_TWO_FACTOR_CODE_LENGTH);
    this.saveRecord(userId, { ...record, pendingSecret: secret, pendingCode: code });
    const label = encodeURIComponent(`${MOCK_TWO_FACTOR_ISSUER}:${this.findEmail(userId)}`);
    return {
      secret,
      otpauthUri: `otpauth://totp/${label}?secret=${secret}&issuer=${MOCK_TWO_FACTOR_ISSUER}&digits=${MOCK_TWO_FACTOR_CODE_LENGTH}&period=30`,
      previewCode: code,
    };
  }

  confirmTwoFactorSetup(confirmation: TwoFactorConfirmation): TwoFactorBackupCodes {
    const userId = this.findUserId();
    const record = this.findRecord();
    if (!record.pendingSecret) {
      throw validationError({ code: 'expired' });
    }
    if (record.pendingCode !== confirmation.code.trim()) {
      throw validationError({ code: 'invalidCode' });
    }
    const codes = createBackupCodes();
    const enabled: MockTwoFactorRecord = {
      enabled: true,
      enabledAt: this.mockBackendService.now(),
      backupCodes: codes,
      usedBackupCodes: 0,
      pendingSecret: null,
      pendingCode: null,
    };
    this.saveRecord(userId, enabled);
    return { codes, status: toStatus(enabled) };
  }

  regenerateBackupCodes(): TwoFactorBackupCodes {
    const userId = this.findUserId();
    const record = this.findRecord();
    if (!record.enabled) {
      throw validationError({ twoFactor: 'disabled' });
    }
    const codes = createBackupCodes();
    const next = { ...record, backupCodes: codes, usedBackupCodes: 0 };
    this.saveRecord(userId, next);
    return { codes, status: toStatus(next) };
  }

  disableTwoFactor(): TwoFactorStatus {
    const userId = this.findUserId();
    const disabled = emptyRecord();
    this.saveRecord(userId, disabled);
    return toStatus(disabled);
  }

  private findUserId(): string {
    const userId = this.token()?.replace(/^mock\./, '');
    if (!userId) {
      throw unauthorizedError();
    }
    return userId;
  }

  private findRecord(): MockTwoFactorRecord {
    const userId = this.findUserId();
    return this.records()[userId] ?? this.seedRecord(userId);
  }

  private seedRecord(userId: string): MockTwoFactorRecord {
    if (!this.findAuthUser(userId)?.twoFactorCode) {
      return emptyRecord();
    }
    return {
      ...emptyRecord(),
      enabled: true,
      enabledAt: MOCK_TWO_FACTOR_ENABLED_AT,
      backupCodes: createBackupCodes(),
      usedBackupCodes: MOCK_SEEDED_USED_BACKUP_CODES,
    };
  }

  private findEmail(userId: string): string {
    return this.findAuthUser(userId)?.email ?? userId;
  }

  private findAuthUser(userId: string): MockAuthUser | undefined {
    try {
      const stored = this.storage.getItem(MOCK_AUTH_USERS_STORAGE_KEY);
      const users = stored ? (JSON.parse(stored) as MockAuthUser[]) : createAuthFixtures();
      return users.find((user) => user.id === userId);
    } catch {
      return createAuthFixtures().find((user) => user.id === userId);
    }
  }

  private saveRecord(userId: string, record: MockTwoFactorRecord): void {
    this.records.update((records) => ({ ...records, [userId]: record }));
    this.storage.setItem(MOCK_TWO_FACTOR_STORAGE_KEY, JSON.stringify(this.records()));
  }

  private loadRecords(): Record<string, MockTwoFactorRecord> {
    try {
      const stored = this.storage.getItem(MOCK_TWO_FACTOR_STORAGE_KEY);
      return stored ? (JSON.parse(stored) as Record<string, MockTwoFactorRecord>) : {};
    } catch {
      return {};
    }
  }
}

function emptyRecord(): MockTwoFactorRecord {
  return {
    enabled: false,
    enabledAt: null,
    backupCodes: [],
    usedBackupCodes: 0,
    pendingSecret: null,
    pendingCode: null,
  };
}

function toStatus(record: MockTwoFactorRecord): TwoFactorStatus {
  return {
    enabled: record.enabled,
    enabledAt: record.enabledAt,
    backupCodesLeft: Math.max(record.backupCodes.length - record.usedBackupCodes, 0),
    backupCodesTotal: record.backupCodes.length,
  };
}

function createBackupCodes(): string[] {
  return Array.from(
    { length: MOCK_BACKUP_CODES_TOTAL },
    () =>
      `${randomText(MOCK_BACKUP_CODE_ALPHABET, MOCK_BACKUP_CODE_PART_LENGTH)}-${randomText(MOCK_BACKUP_CODE_ALPHABET, MOCK_BACKUP_CODE_PART_LENGTH)}`,
  );
}

function randomText(alphabet: string, length: number): string {
  const values = globalThis.crypto.getRandomValues(new Uint32Array(length));
  return Array.from(values, (value) => alphabet[value % alphabet.length]).join('');
}
