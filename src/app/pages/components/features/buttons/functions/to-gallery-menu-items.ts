import { Translation } from '@jsverse/transloco';
import { TxPanelMenuItem } from '@tectra-ng/ui/panel-menu';
import { GalleryButtonsMenuItem } from '../types/gallery-buttons.interface';

export function toGalleryMenuItems(
  items: readonly GalleryButtonsMenuItem[],
  labels: Translation | undefined,
): TxPanelMenuItem[] {
  return items.map((item) =>
    item.separator
      ? { id: item.id, separator: true }
      : {
          id: item.id,
          label: labels?.[item.id] ?? item.id,
          icon: item.icon,
          shortcut: item.shortcut,
          badge: item.badge,
          disabled: item.disabled,
          expanded: item.expanded,
          severity: item.danger ? ('danger' as const) : undefined,
          items: item.items ? toGalleryMenuItems(item.items, labels) : undefined,
        },
  );
}
