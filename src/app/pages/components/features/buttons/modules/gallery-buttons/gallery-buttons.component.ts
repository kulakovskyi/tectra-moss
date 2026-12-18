import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { translateObjectSignal, TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { GalleryPageComponent, GalleryTocLink } from '@moss-pages/components/shared/gallery';
import { GALLERY_BUTTONS_SCOPE } from '../../data/gallery-buttons-scope.data';
import { TxToastService } from '@tectra-ng/ui/toast';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import { GALLERY_BUTTONS_GROUPS } from '../../data/gallery-buttons.data';
import { provideGalleryButtonsScope } from '../../providers/transloco.provider';
import { GalleryButtonsActionsComponent } from '../gallery-buttons-actions/gallery-buttons-actions.component';
import { GalleryButtonsMenusComponent } from '../gallery-buttons-menus/gallery-buttons-menus.component';
import { GalleryButtonsVariantsComponent } from '../gallery-buttons-variants/gallery-buttons-variants.component';

@Component({
  selector: 'moss-gallery-buttons',
  imports: [
    GalleryPageComponent,
    TranslocoDirective,
    GalleryButtonsVariantsComponent,
    GalleryButtonsActionsComponent,
    GalleryButtonsMenusComponent,
  ],
  providers: [provideGalleryButtonsScope()],
  templateUrl: './gallery-buttons.component.html',
  styleUrl: './gallery-buttons.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryButtonsComponent {
  private tocTexts = translateObjectSignal('index', {}, GALLERY_BUTTONS_SCOPE);
  private txToastService = inject(TxToastService);
  private translocoService = inject(TranslocoService);

  protected readonly groups = GALLERY_BUTTONS_GROUPS;

  protected readonly tocLinks = computed<GalleryTocLink[]>(() => {
    const texts = this.tocTexts() as Record<string, string> | undefined;
    return GALLERY_BUTTONS_GROUPS.map((item) => ({
      anchor: item.anchor,
      label: texts?.[item.key] ?? '',
    }));
  });

  announceAction(action: string): void {
    this.txToastService.info(
      this.translocoService.translate(`${MossTranslationScope.GalleryButtons}.toast`, { action }),
    );
  }
}
