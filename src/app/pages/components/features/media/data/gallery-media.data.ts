import { TectraAnalogClockTokens, TectraDeepPartial } from '@tectra-ng/themes';
import { TxIconName } from '@tectra-ng/icons';
import { TxMascotState } from '@tectra-ng/blocks/mascot';
import { TxQrDotStyle } from '@tectra-ng/blocks/qr-code';
import { TxAvatarSize, TxAvatarTone } from '@tectra-ng/ui/avatar';
import { TxBadgeSeverity, TxBadgeSize } from '@tectra-ng/ui/badge';
import { TxCountdownFormat } from '@tectra-ng/ui/countdown';
import { TxDividerAlign, TxDividerType } from '@tectra-ng/ui/divider';
import { TxGalleriaPosition, TxGalleriaResponsiveOption } from '@tectra-ng/ui/galleria';
import { TxCarouselResponsiveOption } from '@tectra-ng/ui/carousel';
import { TxPanelVariant } from '@tectra-ng/ui/panel';
import { TxPillTone, TxPillVariant } from '@tectra-ng/ui/pill';
import { TxTabsVariant } from '@tectra-ng/ui/tabs';
import { TxTagSeverity } from '@tectra-ng/ui/tag';
import { GalleryChip } from '../types/gallery-chip.interface';
import { GalleryClock } from '../types/gallery-clock.interface';
import { GalleryMediaFamily } from '../types/gallery-media-family.interface';
import { GalleryPerson } from '../types/gallery-person.interface';
import { GalleryPhoto } from '../types/gallery-photo.interface';
import { GalleryProduct } from '../types/gallery-product.interface';
import { GalleryStage } from '../types/gallery-stage.interface';

export const MEDIA_FAMILIES: GalleryMediaFamily[] = [
  { key: 'motion', anchor: 'motion' },
  { key: 'identity', anchor: 'identity' },
  { key: 'images', anchor: 'images' },
  { key: 'layout', anchor: 'layout' },
];

export const MEDIA_AVATAR_SIZES: TxAvatarSize[] = ['small', 'medium', 'large', 'xlarge'];
export const MEDIA_AVATAR_TONES: TxAvatarTone[] = [
  'blue',
  'green',
  'sky',
  'orange',
  'purple',
  'red',
];
export const MEDIA_PEOPLE: GalleryPerson[] = [
  { name: 'Olivia Hart', image: '/demo/gallery/portrait-olivia.svg' },
  { name: 'Daniel Reyes', image: '/demo/gallery/portrait-daniel.svg' },
  { name: 'Priya Nair', image: '/demo/gallery/portrait-priya.svg' },
];
export const MEDIA_TEAM = [
  'Olivia Hart',
  'Daniel Reyes',
  'Priya Nair',
  'Tom Becker',
  'Mia Collins',
  'Leo Park',
  'Ana Silva',
  'Sam Okafor',
];
export const MEDIA_TEAM_VISIBLE = 4;
export const MEDIA_INVITEES = ['Eva Novak', 'Noah Fischer', 'Lena Weber'];

export const MEDIA_BADGE_SEVERITIES: TxBadgeSeverity[] = [
  'primary',
  'secondary',
  'success',
  'info',
  'warn',
  'danger',
  'help',
  'contrast',
];
export const MEDIA_BADGE_SIZES: TxBadgeSize[] = ['small', 'medium', 'large', 'xlarge'];
export const MEDIA_TAGS = ['urgent', 'q4', 'renewal'];
export const MEDIA_TAG_SEVERITIES: TxTagSeverity[] = MEDIA_BADGE_SEVERITIES;
export const MEDIA_PILL_TONES: TxPillTone[] = [
  'neutral',
  'primary',
  'success',
  'info',
  'warn',
  'danger',
  'help',
  'contrast',
];
export const MEDIA_PILL_VARIANTS: TxPillVariant[] = ['soft', 'solid', 'outline'];
export const MEDIA_CHIPS: GalleryChip[] = [
  { key: 'vip', icon: 'star' },
  { key: 'renewal', icon: 'calendar' },
  { key: 'enterprise', icon: 'building' },
  { key: 'owner', image: '/demo/gallery/portrait-olivia.svg' },
  { key: 'europe', icon: 'globe' },
];

export const MEDIA_PHOTOS: GalleryPhoto[] = [
  { key: 'office', src: '/demo/office-front.svg' },
  { key: 'workshop', src: '/demo/products/services-workshop.svg' },
  { key: 'board', src: '/demo/products/software-board.svg' },
  { key: 'lunch', src: '/demo/team-lunch.svg' },
  { key: 'whiteboard', src: '/demo/whiteboard.svg' },
  { key: 'training', src: '/demo/products/training-session.svg' },
];
export const MEDIA_THUMBNAIL_POSITIONS: TxGalleriaPosition[] = ['bottom', 'left', 'right', 'top'];
export const MEDIA_GALLERIA_THUMBNAILS = 5;
export const MEDIA_GALLERIA_RESPONSIVE: TxGalleriaResponsiveOption[] = [
  { breakpoint: '1024px', numVisible: 4 },
  { breakpoint: '640px', numVisible: 3 },
];

export const MEDIA_PRODUCTS: GalleryProduct[] = [
  { key: 'dashboard', image: '/demo/products/software-dashboard.svg', price: 49 },
  { key: 'mobile', image: '/demo/products/software-mobile.svg', price: 19 },
  { key: 'headset', image: '/demo/products/hardware-headset.svg', price: 129 },
  { key: 'phone', image: '/demo/products/hardware-phone.svg', price: 249 },
  { key: 'scanner', image: '/demo/products/hardware-scanner.svg', price: 189 },
  { key: 'migration', image: '/demo/products/services-migration.svg', price: 1200 },
];
export const MEDIA_CAROUSEL_VISIBLE = 3;
export const MEDIA_CAROUSEL_AUTOPLAY_MS = 3000;
export const MEDIA_CAROUSEL_RESPONSIVE: TxCarouselResponsiveOption[] = [
  { breakpoint: '1024px', numVisible: 2, numScroll: 1 },
  { breakpoint: '640px', numVisible: 1, numScroll: 1 },
];
export const MEDIA_CURRENCY = 'USD';
export const MEDIA_IMAGE_WIDTH = 240;
export const MEDIA_IMAGE_PREVIEWS = 3;

export const MEDIA_QR_STYLES: TxQrDotStyle[] = ['square', 'dots', 'rounded', 'soft'];
export const MEDIA_QR_DEFAULT = 'https://example.com/invite/acme-corp';
export const MEDIA_QR_SIZE = 168;
export const MEDIA_QR_LOGO = '/moss-logo.svg';

export const MEDIA_DIVIDER_ALIGNS: TxDividerAlign[] = ['start', 'center', 'end'];
export const MEDIA_DIVIDER_TYPES: TxDividerType[] = ['solid', 'dashed', 'dotted'];
export const MEDIA_PANEL_VARIANTS: TxPanelVariant[] = ['card', 'inset', 'plain'];
export const MEDIA_ACCORDION_PANELS = ['billing', 'seats', 'export', 'sso'];
export const MEDIA_TABS_VARIANTS: TxTabsVariant[] = ['line', 'pills', 'segmented'];
export const MEDIA_TABS = ['overview', 'deals', 'files', 'archive'];
export const MEDIA_TAB_ICONS: Record<string, TxIconName> = {
  overview: 'home',
  deals: 'briefcase',
  files: 'paperclip',
  archive: 'box',
};
export const MEDIA_TAB_BADGES: Record<string, number | null> = {
  overview: null,
  deals: 4,
  files: 12,
  archive: null,
};

export const MEDIA_STAGES: GalleryStage[] = [
  { key: 'new', deals: 14 },
  { key: 'qualified', deals: 9 },
  { key: 'demo', deals: 7 },
  { key: 'proposal', deals: 5 },
  { key: 'negotiation', deals: 3 },
  { key: 'won', deals: 11 },
  { key: 'lost', deals: 4 },
];

export const MEDIA_MASCOT_STATES: TxMascotState[] = [
  'idle',
  'thinking',
  'happy',
  'sleeping',
  'walking',
  'waving',
  'looking',
  'hopping',
  'dancing',
  'stretching',
];
export const MEDIA_MASCOT_SIZE = '72px';

export const MEDIA_CLOCK_TOKENS: TectraDeepPartial<TectraAnalogClockTokens> = {
  root: { size: '8rem' },
};
export const MEDIA_MASCOT_HERO_SIZE = '160px';

export const MEDIA_CLOCKS: GalleryClock[] = [
  { key: 'kyiv', timezone: 'Europe/Kyiv' },
  { key: 'newYork', timezone: 'America/New_York' },
  { key: 'tokyo', timezone: 'Asia/Tokyo' },
];
export const MEDIA_COUNTDOWN_FORMATS: TxCountdownFormat[] = ['clock', 'number'];
export const MEDIA_OFFER_MINUTES = 90;
export const MEDIA_ENDING_SOON_SECONDS = 30;
export const MEDIA_SHORT_TIMER_SECONDS = 45;
