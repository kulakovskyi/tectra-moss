import { TxIconName } from '@tectra-ng/icons';
import { ContactFile } from '@moss-api/contacts';

export interface ContactFileTile {
  file: ContactFile;
  icon: TxIconName;
  imageIndex: number | null;
}
