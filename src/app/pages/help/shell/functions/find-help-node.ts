import { TxTreeNode } from '@tectra-ng/ui/tree';

export function findHelpNode<T>(
  nodes: readonly TxTreeNode<T>[],
  key: string,
): TxTreeNode<T> | null {
  for (const node of nodes) {
    if (node.key === key) {
      return node;
    }
    const child = findHelpNode(node.children ?? [], key);
    if (child) {
      return child;
    }
  }
  return null;
}
