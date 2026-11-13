import { TxIconName } from '@tectra-ng/icons';

export interface AuthMenuSection {
  key: string;
  items: readonly AuthMenuItem[];
}

export interface AuthMenuItem {
  key: string;
  icon: TxIconName;
  route?: string;
  badge?: number | string;
  children?: readonly AuthMenuItem[];
}
