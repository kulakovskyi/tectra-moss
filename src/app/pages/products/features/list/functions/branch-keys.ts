import { TxTreeTableNode } from '@tectra-ng/ui/tree-table';
import { PriceListRow } from '../types/price-list-row.interface';

export function branchKeys(nodes: readonly TxTreeTableNode<PriceListRow>[]): string[] {
  return nodes.flatMap((node) => [
    ...(node.children?.length ? [node.data.id] : []),
    ...branchKeys(node.children ?? []),
  ]);
}
