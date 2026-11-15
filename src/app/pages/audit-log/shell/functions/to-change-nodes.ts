import { AuditChange, AuditValueKind } from '@moss-api/audit-log';
import { TxTreeNode } from '@tectra-ng/ui/tree';
import { AuditChangeNode } from '../types/audit-change-node.interface';

export function toChangeNodes(
  changes: readonly AuditChange[],
  labels: Record<string, string> | undefined,
  parentKey = '',
): TxTreeNode<AuditChangeNode>[] {
  return changes.map((change) => {
    const key = parentKey ? `${parentKey}.${change.field}` : change.field;
    const label = labels?.[change.field] ?? change.field;
    const data: AuditChangeNode = { kind: change.kind, before: change.before, after: change.after };
    return change.kind === AuditValueKind.Group
      ? {
          key,
          label,
          data,
          icon: 'folder',
          expanded: true,
          children: toChangeNodes(change.children ?? [], labels, key),
        }
      : { key, label, data, type: 'change', leaf: true };
  });
}
