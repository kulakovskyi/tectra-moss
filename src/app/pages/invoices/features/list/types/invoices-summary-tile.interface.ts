import { TxIconName } from '@tectra-ng/icons';
import { TxStatTileTone } from '@tectra-ng/ui/stat-tiles';

export interface InvoicesSummaryTile {
  key: string;
  icon: TxIconName;
  tone: TxStatTileTone;
  value: number;
  money: boolean;
}
