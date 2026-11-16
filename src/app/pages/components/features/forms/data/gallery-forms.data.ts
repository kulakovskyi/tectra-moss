import { TxKeyFilterPreset } from '@tectra-ng/ui/key-filter';
import { TxPasswordStrength } from '@tectra-ng/ui/password';
import { TxPillTone } from '@tectra-ng/ui/pill';
import { TectraAccent } from '@tectra-ng/tokens';
import {
  GalleryFormsGroup,
  GalleryFormsNode,
  GalleryFormsPerson,
} from '../types/gallery-forms.interface';

export const GALLERY_FORMS_GROUPS: readonly GalleryFormsGroup[] = [
  { key: 'inputs', anchor: 'text-input' },
  { key: 'selects', anchor: 'select' },
  { key: 'pickers', anchor: 'dates' },
  { key: 'choices', anchor: 'checkbox' },
  { key: 'smart', anchor: 'chips' },
  { key: 'layout', anchor: 'labels' },
  { key: 'live', anchor: 'live-form' },
];

export const GALLERY_FORMS_PEOPLE: readonly GalleryFormsPerson[] = [
  { value: 'olivia', label: 'Olivia Hart', company: 'Acme Corp', team: 'sales' },
  { value: 'daniel', label: 'Daniel Reyes', company: 'Northwind', team: 'sales' },
  { value: 'priya', label: 'Priya Nair', company: 'Globex', team: 'success' },
  { value: 'tom', label: 'Tom Becker', company: 'Initech', team: 'success' },
  { value: 'mia', label: 'Mia Chen', company: 'Umbrella', team: 'support' },
  { value: 'lucas', label: 'Lucas Moreau', company: 'Hooli', team: 'support' },
];

export const GALLERY_FORMS_TEAMS = ['sales', 'success', 'support'] as const;

export const GALLERY_FORMS_COMPANIES = [
  'Acme Corp',
  'Northwind',
  'Globex',
  'Initech',
  'Umbrella',
  'Hooli',
  'Stark Industries',
  'Wayne Enterprises',
  'Vandelay Industries',
  'Soylent',
];

export const GALLERY_FORMS_STAGES = ['lead', 'qualified', 'proposal', 'negotiation', 'won', 'lost'];

export const GALLERY_FORMS_TAGS = ['enterprise', 'partner', 'renewal', 'upsell', 'trial', 'atRisk'];

export const GALLERY_FORMS_CHANNELS = ['email', 'phone', 'chat', 'meeting'];

export const GALLERY_FORMS_ROLES = ['admin', 'manager', 'agent', 'viewer'];

export const GALLERY_FORMS_PLANS = ['starter', 'team', 'business'];

export const GALLERY_FORMS_KEY_FILTERS: readonly TxKeyFilterPreset[] = [
  'pint',
  'money',
  'alpha',
  'hex',
];

export const GALLERY_FORMS_SWATCHES: readonly TectraAccent[] = [
  'emerald',
  'teal',
  'sky',
  'indigo',
  'violet',
  'pink',
  'orange',
  'amber',
];

export const GALLERY_FORMS_PICKER_PRESETS: readonly TectraAccent[] = [
  'emerald',
  'sky',
  'violet',
  'rose',
  'amber',
];

export const GALLERY_FORMS_PLACES: readonly GalleryFormsNode[] = [
  {
    key: 'europe',
    children: [
      { key: 'germany', children: [{ key: 'berlin' }, { key: 'munich' }] },
      { key: 'ukraine', children: [{ key: 'kyiv' }, { key: 'lviv' }] },
    ],
  },
  {
    key: 'america',
    children: [
      { key: 'usa', children: [{ key: 'newYork' }, { key: 'austin' }] },
      { key: 'canada', children: [{ key: 'toronto' }, { key: 'vancouver', disabled: true }] },
    ],
  },
];

export const GALLERY_FORMS_DEPARTMENTS: readonly GalleryFormsNode[] = [
  {
    key: 'revenue',
    icon: 'chart-line',
    children: [
      { key: 'sales', icon: 'briefcase' },
      { key: 'success', icon: 'heart' },
      { key: 'marketing', icon: 'megaphone' },
    ],
  },
  {
    key: 'product',
    icon: 'objects-column',
    children: [
      { key: 'design', icon: 'palette' },
      { key: 'engineering', icon: 'code' },
    ],
  },
  { key: 'board', icon: 'crown', disabled: true },
];

export const GALLERY_FORMS_DOMAINS = 'acme.com\nnorthwind.io\nglobex';

export const GALLERY_FORMS_KNOB_MAX = 200;

export const GALLERY_FORMS_DEAL_RANGE = { min: 0, max: 100_000, step: 1_000 };

export const GALLERY_FORMS_STRENGTH_TONES: Record<TxPasswordStrength, TxPillTone> = {
  weak: 'danger',
  medium: 'warn',
  strong: 'success',
};

export const BYTES_IN_MEGABYTE = 1024 * 1024;

export const GALLERY_FORMS_UPLOAD_MAX_BYTES = 5 * BYTES_IN_MEGABYTE;

export const GALLERY_FORMS_EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
