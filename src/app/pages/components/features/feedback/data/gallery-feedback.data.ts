import { TxPlacement } from '@tectra-ng/core/overlay';
import { TxDialogSize, TxDrawerPosition } from '@tectra-ng/ui/dialog';
import { TxMessageSize, TxMessageVariant } from '@tectra-ng/ui/message';
import { MS_IN_SECOND } from '@tectra-ng/utils/date';
import { GalleryBadgeSample } from '../types/gallery-badge-sample.interface';
import { GalleryDealSummary } from '../types/gallery-deal-summary.interface';
import { GalleryEmptySample } from '../types/gallery-empty-sample.interface';
import { GalleryMessageSample } from '../types/gallery-message-sample.interface';
import { GalleryProgressSample } from '../types/gallery-progress-sample.interface';
import { GallerySectionLink } from '../types/gallery-section-link.interface';
import { GalleryStatusSample } from '../types/gallery-status-sample.interface';

export const GALLERY_FEEDBACK_SECTIONS: GallerySectionLink[] = [
  { anchor: 'message', key: 'message' },
  { anchor: 'toast', key: 'toast' },
  { anchor: 'confirm', key: 'confirm' },
  { anchor: 'dialog', key: 'dialog' },
  { anchor: 'drawer', key: 'drawer' },
  { anchor: 'popover', key: 'popover' },
  { anchor: 'tooltip', key: 'tooltip' },
  { anchor: 'progress', key: 'progress' },
  { anchor: 'skeleton', key: 'skeleton' },
  { anchor: 'status-icon', key: 'statusIcon' },
  { anchor: 'empty-state', key: 'emptyState' },
  { anchor: 'network-status', key: 'networkStatus' },
  { anchor: 'badge', key: 'badge' },
];

export const GALLERY_MESSAGE_SAMPLES: GalleryMessageSample[] = [
  { severity: 'info', icon: 'info-circle' },
  { severity: 'success', icon: 'check-circle' },
  { severity: 'warn', icon: 'exclamation-triangle' },
  { severity: 'danger', icon: 'times-circle' },
  { severity: 'primary', icon: 'sparkles' },
  { severity: 'secondary', icon: 'lock' },
  { severity: 'help', icon: 'question-circle' },
  { severity: 'contrast', icon: 'bell' },
];

export const GALLERY_MESSAGE_VARIANTS: (TxMessageVariant | null)[] = [
  null,
  'outlined',
  'text',
  'simple',
];

export const GALLERY_MESSAGE_SIZES: TxMessageSize[] = ['small', 'medium', 'large'];

export const GALLERY_TOAST_LOADING_MS = 2 * MS_IN_SECOND;

export const GALLERY_TOAST_UNDO_LIFE_MS = 8 * MS_IN_SECOND;

export const GALLERY_TOAST_PROGRESS_LIFE_MS = 6 * MS_IN_SECOND;

export const GALLERY_CONFIRM_DELAY_MS = MS_IN_SECOND;

export const GALLERY_SAVE_DELAY_MS = 2 * MS_IN_SECOND;

export const GALLERY_DIALOG_SIZES: TxDialogSize[] = [
  'small',
  'medium',
  'large',
  'xlarge',
  'fullscreen',
];

export const GALLERY_DRAWER_SIDES: TxDrawerPosition[] = ['left', 'right', 'top', 'bottom'];

export const GALLERY_TOOLTIP_SIDES: TxPlacement[] = ['top', 'right', 'bottom', 'left'];

export const GALLERY_SHARE_LINK = 'https://moss.example.com/r/q4-pipeline';

export const GALLERY_PROGRESS_SAMPLES: GalleryProgressSample[] = [
  { key: 'quota', value: 72, severity: 'primary' },
  { key: 'onboarding', value: 100, severity: 'success' },
  { key: 'storage', value: 86, severity: 'warn' },
  { key: 'seats', value: 97, severity: 'danger' },
];

export const GALLERY_UPLOAD_STEP = 12;

export const GALLERY_UPLOAD_TICK_MS = 300;

export const GALLERY_STATUS_SAMPLES: GalleryStatusSample[] = [
  { key: 'synced', severity: 'success' },
  { key: 'updating', severity: 'info' },
  { key: 'expiring', severity: 'warn' },
  { key: 'failed', severity: 'danger' },
  { key: 'paused', severity: 'secondary' },
];

export const GALLERY_EMPTY_TONES: GalleryEmptySample[] = [
  { key: 'inbox', tone: 'primary', icon: 'inbox' },
  { key: 'files', tone: 'neutral', icon: 'file' },
  { key: 'done', tone: 'success', icon: 'check-circle' },
  { key: 'review', tone: 'info', icon: 'info-circle' },
  { key: 'schedule', tone: 'warn', icon: 'clock' },
  { key: 'sync', tone: 'danger', icon: 'exclamation-triangle' },
];

export const GALLERY_BADGE_SAMPLES: GalleryBadgeSample[] = [
  { key: 'new', severity: 'primary' },
  { key: 'draft', severity: 'secondary' },
  { key: 'paid', severity: 'success' },
  { key: 'beta', severity: 'info' },
  { key: 'due', severity: 'warn' },
  { key: 'overdue', severity: 'danger' },
  { key: 'pro', severity: 'help' },
  { key: 'admin', severity: 'contrast' },
];

export const GALLERY_INBOX_UNREAD = 4;

export const GALLERY_BADGE_MAX = 99;

export const GALLERY_ONLINE_PERSON = 'Priya Nair';

export const GALLERY_NOTICES = ['report', 'invoices', 'teammate'];

export const GALLERY_DRAWER_DEAL: GalleryDealSummary = {
  company: 'Acme Corp',
  owner: 'Olivia Hart',
  amount: 48000,
};

export const GALLERY_SKELETON_CONTACT: GalleryDealSummary = {
  company: 'Northwind',
  owner: 'Daniel Reyes',
  amount: 23500,
};
