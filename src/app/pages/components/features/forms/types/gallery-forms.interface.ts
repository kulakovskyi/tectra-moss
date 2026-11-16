import { FormControl } from '@angular/forms';
import { TxIconName } from '@tectra-ng/icons';

export interface GalleryFormsGroup {
  key: string;
  anchor: string;
}

export interface GalleryFormsOption<T = string> {
  label: string;
  value: T;
}

export interface GalleryFormsGroupedOption {
  label: string;
  items: GalleryFormsOption[];
}

export interface GalleryFormsNode {
  key: string;
  icon?: TxIconName;
  disabled?: boolean;
  children?: GalleryFormsNode[];
}

export interface GalleryFormsPerson {
  value: string;
  label: string;
  company: string;
  team: string;
}

export interface GalleryFormsInviteControls {
  name: FormControl<string>;
  email: FormControl<string>;
  role: FormControl<string | null>;
  startDate: FormControl<Date | null>;
  seats: FormControl<number | null>;
  note: FormControl<string>;
  terms: FormControl<boolean>;
}
