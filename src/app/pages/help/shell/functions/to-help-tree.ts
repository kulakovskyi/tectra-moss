import { TxTreeNode } from '@tectra-ng/ui/tree';
import { HelpCategory } from '@moss-api/help-center';

export function toHelpTree(categories: readonly HelpCategory[]): TxTreeNode<HelpCategory>[] {
  const toNode = (category: HelpCategory): TxTreeNode<HelpCategory> => {
    const children = categories.filter((item) => item.parentId === category.id).map(toNode);
    return {
      key: category.id,
      label: category.title,
      icon: category.icon,
      data: category,
      children: children.length ? children : undefined,
      leaf: !children.length,
    };
  };
  return categories.filter((category) => !category.parentId).map(toNode);
}
