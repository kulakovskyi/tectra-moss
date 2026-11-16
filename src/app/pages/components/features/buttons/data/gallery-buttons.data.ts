import { TxButtonSeverity } from '@tectra-ng/ui/button';
import { MS_IN_SECOND } from '@tectra-ng/utils/date';
import { GalleryButtonsGroup, GalleryButtonsMenuItem } from '../types/gallery-buttons.interface';

export const GALLERY_BUTTONS_GROUPS: readonly GalleryButtonsGroup[] = [
  { key: 'buttons', anchor: 'variants' },
  { key: 'actions', anchor: 'split-button' },
  { key: 'menus', anchor: 'menu' },
];

export const GALLERY_BUTTONS_SEVERITIES: readonly TxButtonSeverity[] = [
  'primary',
  'secondary',
  'success',
  'info',
  'warn',
  'danger',
  'help',
  'contrast',
];

export const GALLERY_BUTTONS_VARIANTS = ['solid', 'outlined', 'text', 'raised', 'rounded'] as const;

export const GALLERY_BUTTONS_SIZES = ['small', 'medium', 'large'] as const;

export const GALLERY_BUTTONS_PERIODS = ['day', 'week', 'month', 'quarter'] as const;

export const GALLERY_BUTTONS_SAVE_ITEMS: readonly GalleryButtonsMenuItem[] = [
  { id: 'saveDraft', icon: 'file-edit' },
  { id: 'saveAndSend', icon: 'send' },
  { id: 'saveTemplate', icon: 'clone' },
  { id: 'saveSeparator', separator: true },
  { id: 'discard', icon: 'trash', danger: true },
];

export const GALLERY_BUTTONS_EXPORT_ITEMS: readonly GalleryButtonsMenuItem[] = [
  { id: 'exportCsv', icon: 'file-excel' },
  { id: 'exportPdf', icon: 'file-pdf' },
  { id: 'exportWord', icon: 'file-word' },
];

export const GALLERY_BUTTONS_CREATE_ITEMS: readonly GalleryButtonsMenuItem[] = [
  { id: 'newContact', icon: 'user-plus' },
  { id: 'newDeal', icon: 'briefcase' },
  { id: 'newTask', icon: 'list-check' },
  { id: 'newNote', icon: 'note-sticky' },
];

export const GALLERY_BUTTONS_ROW_ACTIONS: readonly GalleryButtonsMenuItem[] = [
  { id: 'edit', icon: 'pencil' },
  { id: 'duplicate', icon: 'clone' },
  { id: 'archive', icon: 'inbox' },
  { id: 'delete', icon: 'trash', danger: true },
];

export const GALLERY_BUTTONS_MENU_ITEMS: readonly GalleryButtonsMenuItem[] = [
  {
    id: 'dealGroup',
    items: [
      { id: 'edit', icon: 'pencil', shortcut: 'E' },
      { id: 'duplicate', icon: 'clone', shortcut: 'D' },
      { id: 'assign', icon: 'user-edit' },
    ],
  },
  {
    id: 'shareGroup',
    items: [
      { id: 'copyLink', icon: 'link' },
      { id: 'sendEmail', icon: 'envelope', badge: 3 },
      { id: 'exportPdf', icon: 'file-pdf', disabled: true },
    ],
  },
  { id: 'menuSeparator', separator: true },
  { id: 'delete', icon: 'trash', danger: true },
];

export const GALLERY_BUTTONS_TIERED_ITEMS: readonly GalleryButtonsMenuItem[] = [
  { id: 'newDeal', icon: 'briefcase' },
  {
    id: 'moveTo',
    icon: 'directions',
    items: [
      { id: 'stageQualified' },
      { id: 'stageProposal' },
      { id: 'stageNegotiation' },
      { id: 'stageWon', icon: 'trophy' },
    ],
  },
  {
    id: 'assignTo',
    icon: 'user-edit',
    items: [
      { id: 'personOlivia' },
      { id: 'personDaniel' },
      { id: 'personPriya' },
      { id: 'personTom' },
    ],
  },
  { id: 'tieredSeparator', separator: true },
  { id: 'archive', icon: 'inbox' },
];

export const GALLERY_BUTTONS_CONTEXT_ITEMS: readonly GalleryButtonsMenuItem[] = [
  { id: 'open', icon: 'external-link' },
  { id: 'edit', icon: 'pencil' },
  { id: 'copyLink', icon: 'link' },
  {
    id: 'moveTo',
    icon: 'directions',
    items: [{ id: 'stageProposal' }, { id: 'stageNegotiation' }, { id: 'stageWon' }],
  },
  { id: 'contextSeparator', separator: true },
  { id: 'delete', icon: 'trash', danger: true },
];

export const GALLERY_BUTTONS_MENUBAR_ITEMS: readonly GalleryButtonsMenuItem[] = [
  { id: 'dashboard', icon: 'home' },
  {
    id: 'sales',
    icon: 'briefcase',
    items: [
      { id: 'deals', icon: 'briefcase' },
      { id: 'quotes', icon: 'receipt' },
      { id: 'invoices', icon: 'file' },
    ],
  },
  {
    id: 'people',
    icon: 'users',
    items: [
      { id: 'contacts', icon: 'address-book' },
      { id: 'companies', icon: 'building' },
    ],
  },
  { id: 'reports', icon: 'chart-bar', badge: 2 },
];

export const GALLERY_BUTTONS_PANEL_ITEMS: readonly GalleryButtonsMenuItem[] = [
  {
    id: 'sales',
    icon: 'briefcase',
    expanded: true,
    items: [
      { id: 'deals', icon: 'briefcase', badge: 12 },
      { id: 'quotes', icon: 'receipt' },
      { id: 'invoices', icon: 'file' },
    ],
  },
  {
    id: 'people',
    icon: 'users',
    items: [
      { id: 'contacts', icon: 'address-book' },
      { id: 'companies', icon: 'building' },
    ],
  },
  {
    id: 'reports',
    icon: 'chart-bar',
    items: [
      { id: 'pipeline', icon: 'chart-line' },
      { id: 'revenue', icon: 'chart-pie' },
    ],
  },
];

export const GALLERY_BUTTONS_LOADING_MS = 1.5 * MS_IN_SECOND;
