import { ChangeDetectionStrategy, Component, computed, output } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxActionsMenu, TxActionsMenuItem } from '@tectra-ng/blocks/actions-menu';
import { TxButton } from '@tectra-ng/ui/button';
import { TxInput } from '@tectra-ng/ui/input';
import { TxIconField, TxInputIcon } from '@tectra-ng/ui/icon-field';
import { TxMenuItemEvent } from '@tectra-ng/ui/menu';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxSpeedDial } from '@tectra-ng/ui/speed-dial';
import { TxSplitButton } from '@tectra-ng/ui/split-button';
import { TxToolbar, TxToolbarCenter, TxToolbarEnd, TxToolbarStart } from '@tectra-ng/ui/toolbar';
import { TxTooltip } from '@tectra-ng/ui/tooltip';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import {
  GALLERY_BUTTONS_CREATE_ITEMS,
  GALLERY_BUTTONS_EXPORT_ITEMS,
  GALLERY_BUTTONS_ROW_ACTIONS,
  GALLERY_BUTTONS_SAVE_ITEMS,
} from '../../data/gallery-buttons.data';
import { GALLERY_BUTTONS_SCOPE } from '../../data/gallery-buttons-scope.data';
import { toGalleryMenuItems } from '../../functions/to-gallery-menu-items';

@Component({
  selector: 'moss-gallery-buttons-actions',
  imports: [
    TranslocoDirective,
    TxActionsMenu,
    TxButton,
    TxIconField,
    TxInput,
    TxInputIcon,
    TxPill,
    TxSpeedDial,
    TxSplitButton,
    TxToolbar,
    TxToolbarCenter,
    TxToolbarEnd,
    TxToolbarStart,
    TxTooltip,
    GallerySectionComponent,
  ],
  templateUrl: './gallery-buttons-actions.component.html',
  styleUrl: './gallery-buttons-actions.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryButtonsActionsComponent {
  private itemTexts = translateObjectSignal('items', {}, GALLERY_BUTTONS_SCOPE);

  readonly action = output<string>();

  protected readonly saveItems = computed(() =>
    toGalleryMenuItems(GALLERY_BUTTONS_SAVE_ITEMS, this.itemTexts()),
  );
  protected readonly exportItems = computed(() =>
    toGalleryMenuItems(GALLERY_BUTTONS_EXPORT_ITEMS, this.itemTexts()),
  );
  protected readonly createItems = computed(() =>
    toGalleryMenuItems(GALLERY_BUTTONS_CREATE_ITEMS, this.itemTexts()),
  );
  protected readonly rowActions = computed<TxActionsMenuItem[]>(() =>
    GALLERY_BUTTONS_ROW_ACTIONS.map((item) => ({
      id: item.id,
      label: this.itemTexts()?.[item.id] ?? item.id,
      icon: item.icon,
      danger: item.danger,
    })),
  );

  pressButton(label: string): void {
    this.action.emit(label);
  }

  pickItem(event: TxMenuItemEvent): void {
    this.action.emit(event.item.label ?? '');
  }

  pickRowAction(id: string): void {
    this.action.emit(this.itemTexts()?.[id] ?? id);
  }
}
