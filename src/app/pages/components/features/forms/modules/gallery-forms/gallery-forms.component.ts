import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { translateObjectSignal, TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { GalleryPageComponent, GalleryTocLink } from '@moss-pages/components/shared/gallery';
import { GALLERY_FORMS_SCOPE } from '../../data/gallery-forms-scope.data';
import { TxToastService } from '@tectra-ng/ui/toast';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import { GALLERY_FORMS_GROUPS } from '../../data/gallery-forms.data';
import { provideGalleryFormsScope } from '../../providers/transloco.provider';
import { GalleryFormsChoicesComponent } from '../gallery-forms-choices/gallery-forms-choices.component';
import { GalleryFormsInputsComponent } from '../gallery-forms-inputs/gallery-forms-inputs.component';
import { GalleryFormsLayoutComponent } from '../gallery-forms-layout/gallery-forms-layout.component';
import { GalleryFormsLiveComponent } from '../gallery-forms-live/gallery-forms-live.component';
import { GalleryFormsPickersComponent } from '../gallery-forms-pickers/gallery-forms-pickers.component';
import { GalleryFormsSelectsComponent } from '../gallery-forms-selects/gallery-forms-selects.component';
import { GalleryFormsSmartComponent } from '../gallery-forms-smart/gallery-forms-smart.component';

@Component({
  selector: 'moss-gallery-forms',
  imports: [
    GalleryPageComponent,
    TranslocoDirective,
    GalleryFormsInputsComponent,
    GalleryFormsSelectsComponent,
    GalleryFormsPickersComponent,
    GalleryFormsChoicesComponent,
    GalleryFormsSmartComponent,
    GalleryFormsLayoutComponent,
    GalleryFormsLiveComponent,
  ],
  providers: [provideGalleryFormsScope()],
  templateUrl: './gallery-forms.component.html',
  styleUrl: './gallery-forms.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryFormsComponent {
  private tocTexts = translateObjectSignal('index', {}, GALLERY_FORMS_SCOPE);
  private txToastService = inject(TxToastService);
  private translocoService = inject(TranslocoService);

  protected readonly groups = GALLERY_FORMS_GROUPS;

  protected readonly tocLinks = computed<GalleryTocLink[]>(() => {
    const texts = this.tocTexts() as Record<string, string> | undefined;
    return GALLERY_FORMS_GROUPS.map((item) => ({
      anchor: item.anchor,
      label: texts?.[item.key] ?? '',
    }));
  });

  announceInvite(name: string): void {
    this.txToastService.success(
      this.translocoService.translate(`${MossTranslationScope.GalleryForms}.live.sent`, { name }),
    );
  }
}
