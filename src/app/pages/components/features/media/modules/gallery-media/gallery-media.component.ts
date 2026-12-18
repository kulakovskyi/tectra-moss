import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { translateObjectSignal, TranslocoDirective } from '@jsverse/transloco';
import { GalleryPageComponent, GalleryTocLink } from '@moss-pages/components/shared/gallery';
import { GALLERY_MEDIA_SCOPE } from '../../data/gallery-media-scope.data';
import { MEDIA_FAMILIES } from '../../data/gallery-media.data';
import { scrollToFragmentOnLoad } from '../../functions/scroll-to-fragment';
import { provideGalleryMediaScope } from '../../providers/transloco.provider';
import { MediaIdentityComponent } from '../media-identity/media-identity.component';
import { MediaImagesComponent } from '../media-images/media-images.component';
import { MediaLayoutComponent } from '../media-layout/media-layout.component';
import { MediaMotionComponent } from '../media-motion/media-motion.component';

@Component({
  selector: 'moss-gallery-media',
  imports: [
    GalleryPageComponent,
    TranslocoDirective,
    MediaIdentityComponent,
    MediaImagesComponent,
    MediaLayoutComponent,
    MediaMotionComponent,
  ],
  providers: [provideGalleryMediaScope()],
  templateUrl: './gallery-media.component.html',
  styleUrl: './gallery-media.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryMediaComponent {
  private tocTexts = translateObjectSignal('families', {}, GALLERY_MEDIA_SCOPE);
  private readonly fragmentScroll = scrollToFragmentOnLoad();

  protected readonly families = MEDIA_FAMILIES;

  protected readonly tocLinks = computed<GalleryTocLink[]>(() => {
    const texts = this.tocTexts() as Record<string, string> | undefined;
    return MEDIA_FAMILIES.map((item) => ({ anchor: item.anchor, label: texts?.[item.key] ?? '' }));
  });
}
