export interface TwoFactorStatus {
  enabled: boolean;
  enabledAt: string | null;
  backupCodesLeft: number;
  backupCodesTotal: number;
}

export interface TwoFactorSetup {
  secret: string;
  otpauthUri: string;
  previewCode: string | null;
}

export interface TwoFactorConfirmation {
  code: string;
}

export interface TwoFactorBackupCodes {
  codes: string[];
  status: TwoFactorStatus;
}

export interface MockTwoFactorRecord {
  enabled: boolean;
  enabledAt: string | null;
  backupCodes: string[];
  usedBackupCodes: number;
  pendingSecret: string | null;
  pendingCode: string | null;
}
