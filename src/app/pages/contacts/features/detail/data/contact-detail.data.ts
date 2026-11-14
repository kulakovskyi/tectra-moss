import { TxPassThroughPart } from '@tectra-ng/core/config';
import { TxIconName } from '@tectra-ng/icons';
import { TxImagePart } from '@tectra-ng/ui/image';
import { TxPillTone } from '@tectra-ng/ui/pill';
import { TxTableColumn } from '@tectra-ng/ui/table';
import { TxTimelinePart } from '@tectra-ng/ui/timeline';
import { ContactActivityKind, ContactDealStage } from '@moss-api/contacts';
import { ContactDetailTab } from '../types/contact-detail-tab.enum';

export const CONTACT_DETAIL_SKELETON_FACTS = [1, 2, 3, 4, 5, 6];

export const CONTACT_DETAIL_SKELETON_ROWS = [1, 2, 3];

export const CONTACT_DETAIL_TABS: readonly ContactDetailTab[] = [
  ContactDetailTab.Activity,
  ContactDetailTab.Notes,
  ContactDetailTab.Deals,
  ContactDetailTab.Files,
];

export const CONTACT_ACTIVITY_ICONS: Record<ContactActivityKind, TxIconName> = {
  [ContactActivityKind.Created]: 'user-plus',
  [ContactActivityKind.Call]: 'phone',
  [ContactActivityKind.Email]: 'envelope',
  [ContactActivityKind.Meeting]: 'calendar',
  [ContactActivityKind.StatusChanged]: 'flag',
  [ContactActivityKind.DealCreated]: 'briefcase',
  [ContactActivityKind.NoteAdded]: 'note-sticky',
  [ContactActivityKind.FileAdded]: 'paperclip',
};

export const CONTACT_DEAL_STAGE_TONES: Record<ContactDealStage, TxPillTone> = {
  [ContactDealStage.Qualified]: 'neutral',
  [ContactDealStage.Proposal]: 'info',
  [ContactDealStage.Negotiation]: 'warn',
  [ContactDealStage.Won]: 'success',
  [ContactDealStage.Lost]: 'danger',
};

export const CONTACT_DEAL_COLUMNS: readonly TxTableColumn[] = [
  { field: 'name', cardTitle: true, minWidth: '12rem' },
  { field: 'stage', width: '8rem' },
  { field: 'amount', width: '9rem', align: 'end' },
  { field: 'closeDate', width: '9rem' },
];

export const BYTES_IN_MEGABYTE = 1024 * 1024;

export const CONTACT_FILE_MAX_SIZE = 10 * BYTES_IN_MEGABYTE;

export const CONTACT_FILE_ACCEPT = 'image/*,.pdf,.csv,.xlsx,.docx';

export const CONTACT_TIMELINE_PT: Partial<Record<TxTimelinePart, TxPassThroughPart>> = {
  eventOpposite: { style: { flex: '0', padding: '0' } },
};

export const CONTACT_FILE_IMAGE_PT: Partial<Record<TxImagePart, TxPassThroughPart>> = {
  root: { style: { display: 'block', width: '100%', height: '100%' } },
  image: { style: { width: '100%', height: '100%', objectFit: 'cover' } },
};
