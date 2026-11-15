import { TxTreeTableNode } from '@tectra-ng/ui/tree-table';
import { PriceListRow } from './price-list-row.interface';

export interface PriceList {
  nodes: TxTreeTableNode<PriceListRow>[];
  productCount: number;
}
