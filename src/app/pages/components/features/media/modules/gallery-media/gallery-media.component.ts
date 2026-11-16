import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxTab, TxTabList, TxTabValue, TxTabs } from '@tectra-ng/ui/tabs';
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
    TxTabs,
    TxTabList,
    TxTab,
    RouterLink,
    TranslocoDirective,
    TxPageHeader,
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
  protected readonly activeAnchor = signal<TxTabValue | undefined>(undefined);
  private readonly fragmentScroll = scrollToFragmentOnLoad();

  protected readonly families = MEDIA_FAMILIES;
}
