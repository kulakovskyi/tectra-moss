import { Translation } from '@jsverse/transloco';
import { TxTreeNode } from '@tectra-ng/ui/tree-select';
import { GalleryFormsNode } from '../types/gallery-forms.interface';

export function toGalleryFormsTree(
  nodes: readonly GalleryFormsNode[],
  labels: Translation | undefined,
): TxTreeNode[] {
  return nodes.map((node) => ({
    key: node.key,
    label: labels?.[node.key] ?? node.key,
    icon: node.icon,
    disabled: node.disabled,
    children: node.children ? toGalleryFormsTree(node.children, labels) : undefined,
  }));
}
