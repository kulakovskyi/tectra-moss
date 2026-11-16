import { TxIconName } from '@tectra-ng/icons';

export interface GalleryButtonsGroup {
  key: string;
  anchor: string;
}

export interface GalleryButtonsMenuItem {
  id: string;
  icon?: TxIconName;
  shortcut?: string;
  badge?: number;
  danger?: boolean;
  disabled?: boolean;
  separator?: boolean;
  expanded?: boolean;
  items?: GalleryButtonsMenuItem[];
}
