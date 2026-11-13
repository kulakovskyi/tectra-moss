import { ContactStatus } from '@moss-api/contacts';
import { TxPillTone } from '@tectra-ng/ui/pill';

export const CONTACT_STATUSES: readonly ContactStatus[] = [
  ContactStatus.Lead,
  ContactStatus.Prospect,
  ContactStatus.Customer,
  ContactStatus.Churned,
];

export const CONTACT_STATUS_TONES: Record<ContactStatus, TxPillTone> = {
  [ContactStatus.Lead]: 'info',
  [ContactStatus.Prospect]: 'warn',
  [ContactStatus.Customer]: 'success',
  [ContactStatus.Churned]: 'neutral',
};
