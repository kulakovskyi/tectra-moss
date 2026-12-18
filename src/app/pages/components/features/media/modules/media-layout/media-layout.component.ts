import { TxSelectButton } from '@tectra-ng/ui/select-button';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { translateObjectSignal, TranslocoDirective } from '@jsverse/transloco';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import {
  TxAccordion,
  TxAccordionContent,
  TxAccordionHeader,
  TxAccordionPanel,
} from '@tectra-ng/ui/accordion';
import { TxButton } from '@tectra-ng/ui/button';
import { TxDivider } from '@tectra-ng/ui/divider';
import { TxFieldset } from '@tectra-ng/ui/fieldset';
import { TxPanel, TxPanelVariant } from '@tectra-ng/ui/panel';
import { TxTag } from '@tectra-ng/ui/tag';
import {
  TxTabItem,
  TxTabPanel,
  TxTabPanelContent,
  TxTabPanels,
  TxTabs,
  TxTabsVariant,
  TxTabValue,
} from '@tectra-ng/ui/tabs';
import { TxToggleSwitch } from '@tectra-ng/ui/toggle-switch';
import {
  MEDIA_ACCORDION_PANELS,
  MEDIA_DIVIDER_ALIGNS,
  MEDIA_DIVIDER_TYPES,
  MEDIA_PANEL_VARIANTS,
  MEDIA_TAB_BADGES,
  MEDIA_TAB_ICONS,
  MEDIA_TABS,
  MEDIA_TABS_VARIANTS,
} from '../../data/gallery-media.data';
import { GALLERY_MEDIA_SCOPE } from '../../data/gallery-media-scope.data';
import { pickOption } from '../../functions/pick-option';
import { tabItems } from '../../functions/tab-items';

@Component({
  selector: 'moss-media-layout',
  imports: [
    TxSelectButton,
    FormsModule,
    TranslocoDirective,
    GallerySectionComponent,
    TxAccordion,
    TxAccordionContent,
    TxAccordionHeader,
    TxAccordionPanel,
    TxButton,
    TxDivider,
    TxFieldset,
    TxPanel,
    TxTabPanel,
    TxTabPanelContent,
    TxTabPanels,
    TxTabs,
    TxTag,
    TxToggleSwitch,
  ],
  templateUrl: './media-layout.component.html',
  styleUrl: './media-layout.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MediaLayoutComponent {
  private texts = translateObjectSignal('layout', {}, GALLERY_MEDIA_SCOPE);
  private options = translateObjectSignal('options', {}, GALLERY_MEDIA_SCOPE);

  protected readonly accordionPanels = MEDIA_ACCORDION_PANELS;
  protected readonly dividerAligns = MEDIA_DIVIDER_ALIGNS;
  protected readonly dividerTypes = MEDIA_DIVIDER_TYPES;

  protected readonly tabsVariant = signal<TxTabsVariant>('line');
  protected readonly smallTabs = signal(false);
  protected readonly verticalTabs = signal(false);
  protected readonly activeTab = signal<TxTabValue>(MEDIA_TABS[0]);
  protected readonly multiple = signal(false);
  protected readonly panelVariant = signal<TxPanelVariant>('card');
  protected readonly panelCollapsed = signal(false);
  protected readonly fieldsetCollapsed = signal(false);

  protected readonly variantTabs = computed(() =>
    tabItems(MEDIA_TABS_VARIANTS, this.options()['variants']),
  );
  protected readonly panelTabs = computed(() =>
    tabItems(MEDIA_PANEL_VARIANTS, this.options()['panels']),
  );
  protected readonly demoTabs = computed<TxTabItem[]>(() =>
    MEDIA_TABS.map((tab) => ({
      value: tab,
      label: this.texts()['tabs']?.['items']?.[tab] ?? '',
      icon: MEDIA_TAB_ICONS[tab],
      badge: MEDIA_TAB_BADGES[tab],
      disabled: tab === 'archive',
    })),
  );

  changeVariant(value: unknown): void {
    const variant = pickOption(MEDIA_TABS_VARIANTS, value);
    if (variant) {
      this.tabsVariant.set(variant);
    }
  }

  changePanelVariant(value: unknown): void {
    const variant = pickOption(MEDIA_PANEL_VARIANTS, value);
    if (variant) {
      this.panelVariant.set(variant);
    }
  }

  selectTab(value: TxTabValue | undefined): void {
    if (value !== undefined) {
      this.activeTab.set(value);
    }
  }
}
