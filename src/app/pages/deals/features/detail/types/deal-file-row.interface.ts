import { TxIconName } from '@tectra-ng/icons';
import { DealFile } from '@moss-api/deals';

export interface DealFileRow extends DealFile {
  icon: TxIconName;
}
