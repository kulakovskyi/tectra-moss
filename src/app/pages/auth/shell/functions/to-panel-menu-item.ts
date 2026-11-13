import { TxPanelMenuItem } from '@tectra-ng/ui/panel-menu';
import { AuthMenuItem } from '../types/auth-menu.interface';

export function toPanelMenuItem(
  item: AuthMenuItem,
  labels: Record<string, string>,
): TxPanelMenuItem {
  return {
    label: labels[item.key] ?? '',
    icon: item.icon,
    routerLink: item.route,
    routerLinkActiveOptions: { exact: item.route === '/' },
    badge: item.badge,
    items: item.children?.map((child) => toPanelMenuItem(child, labels)),
  };
}
