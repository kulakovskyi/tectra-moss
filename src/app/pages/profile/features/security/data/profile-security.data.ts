import { SecurityIntroPoint } from '../types/security-intro-point.interface';
import { ProfileSecurityStep } from '../types/profile-security-step.enum';

export const SECURITY_CODE_LENGTH = 6;

export const SECURITY_QR_SIZE = 208;

export const SECURITY_SECRET_GROUP = 4;

export const SECURITY_BACKUP_CODES_LOW = 3;

export const SECURITY_BACKUP_CODES_FILE = 'moss-backup-codes.txt';

export const SECURITY_SETUP_STEPS: readonly ProfileSecurityStep[] = [
  ProfileSecurityStep.Scan,
  ProfileSecurityStep.Verify,
  ProfileSecurityStep.Codes,
];

export const SECURITY_SCAN_GUIDE = ['open', 'scan', 'enter'];

export const SECURITY_INTRO_POINTS: readonly SecurityIntroPoint[] = [
  { key: 'phone', icon: 'mobile' },
  { key: 'codes', icon: 'key' },
  { key: 'time', icon: 'clock' },
];
