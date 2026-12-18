import { ChangeDetectionStrategy, Component, computed, output } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxButton } from '@tectra-ng/ui/button';
import { TxContextMenu, TxMenu, TxMenuItemEvent, TxMenuTrigger } from '@tectra-ng/ui/menu';
import { TxMenubar } from '@tectra-ng/ui/menubar';
import { TxPanelMenu, TxPanelMenuItemEvent } from '@tectra-ng/ui/panel-menu';
import { TxPill } from '@tectra-ng/ui/pill';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import {
  GALLERY_BUTTONS_CONTEXT_ITEMS,
  GALLERY_BUTTONS_MENU_ITEMS,
  GALLERY_BUTTONS_MENUBAR_ITEMS,
  GALLERY_BUTTONS_PANEL_ITEMS,
  GALLERY_BUTTONS_TIERED_ITEMS,
} from '../../data/gallery-buttons.data';
import { GALLERY_BUTTONS_SCOPE } from '../../data/gallery-buttons-scope.data';
import { toGalleryMenuItems } from '../../functions/to-gallery-menu-items';

@Component({
  selector: 'moss-gallery-buttons-menus',
  imports: [
    TranslocoDirective,
    TxAvatar,
    TxButton,
    TxContextMenu,
    TxMenu,
    TxMenuTrigger,
    TxMenubar,
    TxPanelMenu,
    TxPill,
    GallerySectionComponent,
  ],
  templateUrl: './gallery-buttons-menus.component.html',
  styleUrl: './gallery-buttons-menus.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryButtonsMenusComponent {
  private itemTexts = translateObjectSignal('items', {}, GALLERY_BUTTONS_SCOPE);

  readonly action = output<string>();

  protected readonly menuItems = computed(() =>
    toGalleryMenuItems(GALLERY_BUTTONS_MENU_ITEMS, this.itemTexts()),
  );
  protected readonly tieredItems = computed(() =>
    toGalleryMenuItems(GALLERY_BUTTONS_TIERED_ITEMS, this.itemTexts()),
  );
  protected readonly contextItems = computed(() =>
    toGalleryMenuItems(GALLERY_BUTTONS_CONTEXT_ITEMS, this.itemTexts()),
  );
  protected readonly menubarItems = computed(() =>
    toGalleryMenuItems(GALLERY_BUTTONS_MENUBAR_ITEMS, this.itemTexts()),
  );
  protected readonly panelItems = computed(() =>
    toGalleryMenuItems(GALLERY_BUTTONS_PANEL_ITEMS, this.itemTexts()),
  );

  pickItem(event: TxMenuItemEvent | TxPanelMenuItemEvent): void {
    this.action.emit(event.item.label ?? '');
  }
}
