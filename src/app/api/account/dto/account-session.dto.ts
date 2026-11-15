import { AccountDeviceKind } from './account-device-kind.enum';

export interface AccountSession {
  id: string;
  device: AccountDeviceKind;
  deviceName: string;
  os: string;
  browser: string;
  city: string;
  country: string;
  ip: string;
  signedInAt: string;
  lastActiveAt: string;
  current: boolean;
}

export interface SessionsSignedOut {
  count: number;
}
