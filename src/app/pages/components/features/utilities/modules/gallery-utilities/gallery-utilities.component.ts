import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { translateObjectSignal, TranslocoDirective } from '@jsverse/transloco';
import { GalleryPageComponent, GalleryTocLink } from '@moss-pages/components/shared/gallery';
import { GALLERY_UTILITIES_SCOPE } from '../../data/gallery-utilities-scope.data';
import { UTILITIES_FAMILIES } from '../../data/gallery-utilities.data';
import { scrollToFragmentOnLoad } from '../../functions/scroll-to-fragment';
import { provideGalleryUtilitiesScope } from '../../providers/transloco.provider';
import { UtilitiesDomComponent } from '../utilities-dom/utilities-dom.component';
import { UtilitiesFormatComponent } from '../utilities-format/utilities-format.component';
import { UtilitiesTimeComponent } from '../utilities-time/utilities-time.component';
import { UtilitiesFormsComponent } from '../utilities-forms/utilities-forms.component';

@Component({
  selector: 'moss-gallery-utilities',
  imports: [
    GalleryPageComponent,
    TranslocoDirective,
    UtilitiesDomComponent,
    UtilitiesFormatComponent,
    UtilitiesTimeComponent,
    UtilitiesFormsComponent,
  ],
  providers: [provideGalleryUtilitiesScope()],
  templateUrl: './gallery-utilities.component.html',
  styleUrl: './gallery-utilities.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryUtilitiesComponent {
  private tocTexts = translateObjectSignal('families', {}, GALLERY_UTILITIES_SCOPE);
  private readonly fragmentScroll = scrollToFragmentOnLoad();

  protected readonly families = UTILITIES_FAMILIES;

  protected readonly tocLinks = computed<GalleryTocLink[]>(() => {
    const texts = this.tocTexts() as Record<string, string> | undefined;
    return UTILITIES_FAMILIES.map((item) => ({
      anchor: item.anchor,
      label: texts?.[item.key] ?? '',
    }));
  });
}
