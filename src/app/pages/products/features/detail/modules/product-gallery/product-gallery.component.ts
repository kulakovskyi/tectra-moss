import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TxGalleria, TxGalleriaImage } from '@tectra-ng/ui/galleria';
import {
  PRODUCT_GALLERY_RESPONSIVE,
  PRODUCT_GALLERY_THUMBNAILS,
  PRODUCT_IMAGE_HEIGHT,
  PRODUCT_IMAGE_WIDTH,
} from '../../data/product-detail.data';

@Component({
  selector: 'moss-product-gallery',
  imports: [TxGalleria],
  templateUrl: './product-gallery.component.html',
  styleUrl: './product-gallery.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductGalleryComponent {
  readonly images = input.required<string[]>();
  readonly name = input.required<string>();

  protected readonly thumbnails = PRODUCT_GALLERY_THUMBNAILS;
  protected readonly responsive = PRODUCT_GALLERY_RESPONSIVE;
  protected readonly photos = computed<TxGalleriaImage[]>(() => {
    const images = this.images();
    return images.map((src, index) => ({
      src,
      alt: `${this.name()} ${index + 1}/${images.length}`,
      width: PRODUCT_IMAGE_WIDTH,
      height: PRODUCT_IMAGE_HEIGHT,
    }));
  });
}
