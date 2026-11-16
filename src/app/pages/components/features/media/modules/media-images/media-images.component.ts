import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { translateObjectSignal, TranslocoDirective } from '@jsverse/transloco';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { TxQrCode, TxQrDotStyle } from '@tectra-ng/blocks/qr-code';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { TxCarousel, TxCarouselItemTemplate } from '@tectra-ng/ui/carousel';
import { TxField } from '@tectra-ng/ui/field';
import { TxGalleria, TxGalleriaImage, TxGalleriaPosition } from '@tectra-ng/ui/galleria';
import { TxImage } from '@tectra-ng/ui/image';
import { TxInput } from '@tectra-ng/ui/input';
import { TxTabs, TxTabValue } from '@tectra-ng/ui/tabs';
import { TxToggleSwitch } from '@tectra-ng/ui/toggle-switch';
import {
  MEDIA_CAROUSEL_AUTOPLAY_MS,
  MEDIA_CAROUSEL_RESPONSIVE,
  MEDIA_CAROUSEL_VISIBLE,
  MEDIA_CURRENCY,
  MEDIA_GALLERIA_RESPONSIVE,
  MEDIA_GALLERIA_THUMBNAILS,
  MEDIA_IMAGE_PREVIEWS,
  MEDIA_IMAGE_WIDTH,
  MEDIA_PHOTOS,
  MEDIA_PRODUCTS,
  MEDIA_QR_DEFAULT,
  MEDIA_QR_LOGO,
  MEDIA_QR_SIZE,
  MEDIA_QR_STYLES,
  MEDIA_THUMBNAIL_POSITIONS,
} from '../../data/gallery-media.data';
import { GALLERY_MEDIA_SCOPE } from '../../data/gallery-media-scope.data';
import { pickOption } from '../../functions/pick-option';
import { tabItems } from '../../functions/tab-items';

@Component({
  selector: 'moss-media-images',
  imports: [
    FormsModule,
    TranslocoDirective,
    GallerySectionComponent,
    TxAmount,
    TxButton,
    TxCard,
    TxCarousel,
    TxCarouselItemTemplate,
    TxField,
    TxGalleria,
    TxImage,
    TxInput,
    TxQrCode,
    TxTabs,
    TxToggleSwitch,
  ],
  templateUrl: './media-images.component.html',
  styleUrl: './media-images.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MediaImagesComponent {
  private texts = translateObjectSignal('images', {}, GALLERY_MEDIA_SCOPE);
  private options = translateObjectSignal('options', {}, GALLERY_MEDIA_SCOPE);

  protected readonly previews = MEDIA_PHOTOS.slice(0, MEDIA_IMAGE_PREVIEWS);
  protected readonly products = MEDIA_PRODUCTS;
  protected readonly currency = MEDIA_CURRENCY;
  protected readonly imageWidth = MEDIA_IMAGE_WIDTH;
  protected readonly thumbnails = MEDIA_GALLERIA_THUMBNAILS;
  protected readonly galleriaResponsive = MEDIA_GALLERIA_RESPONSIVE;
  protected readonly carouselVisible = MEDIA_CAROUSEL_VISIBLE;
  protected readonly carouselResponsive = MEDIA_CAROUSEL_RESPONSIVE;
  protected readonly qrSize = MEDIA_QR_SIZE;

  protected readonly thumbnailsPosition = signal<TxGalleriaPosition>('bottom');
  protected readonly activePhoto = signal(0);
  protected readonly fullScreen = signal(false);
  protected readonly autoplay = signal(false);
  protected readonly circular = signal(true);
  protected readonly lastAdded = signal('');
  protected readonly qrText = signal(MEDIA_QR_DEFAULT);
  protected readonly qrStyle = signal<TxQrDotStyle>('rounded');
  protected readonly qrLogo = signal(false);

  protected readonly positionTabs = computed(() =>
    tabItems(MEDIA_THUMBNAIL_POSITIONS, this.options()['positions']),
  );
  protected readonly qrTabs = computed(() =>
    tabItems(MEDIA_QR_STYLES, this.options()['dotStyles']),
  );
  protected readonly photos = computed<TxGalleriaImage[]>(() =>
    MEDIA_PHOTOS.map((photo) => ({
      src: photo.src,
      thumbnailSrc: photo.src,
      alt: this.texts()['photos']?.[photo.key]?.['title'] ?? '',
      title: this.texts()['photos']?.[photo.key]?.['title'] ?? '',
      description: this.texts()['photos']?.[photo.key]?.['text'] ?? '',
    })),
  );
  protected readonly activeTitle = computed(() => this.photos()[this.activePhoto()]?.title ?? '');
  protected readonly qrLogoSrc = computed(() => (this.qrLogo() ? MEDIA_QR_LOGO : undefined));
  protected readonly carouselInterval = computed(() =>
    this.autoplay() ? MEDIA_CAROUSEL_AUTOPLAY_MS : 0,
  );

  changePosition(value: TxTabValue | undefined): void {
    const position = pickOption(MEDIA_THUMBNAIL_POSITIONS, value);
    if (position) {
      this.thumbnailsPosition.set(position);
    }
  }

  changeQrStyle(value: TxTabValue | undefined): void {
    const style = pickOption(MEDIA_QR_STYLES, value);
    if (style) {
      this.qrStyle.set(style);
    }
  }

  openFullScreen(index: number): void {
    this.activePhoto.set(index);
    this.fullScreen.set(true);
  }
}
