import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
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
    RouterLink,
    TranslocoDirective,
    TxPageHeader,
    TxButton,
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
  private txToastService = inject(TxToastService);
  private translocoService = inject(TranslocoService);

  protected readonly groups = GALLERY_BUTTONS_GROUPS;

  announceAction(action: string): void {
    this.txToastService.info(
      this.translocoService.translate(`${MossTranslationScope.GalleryButtons}.toast`, { action }),
    );
  }
}
