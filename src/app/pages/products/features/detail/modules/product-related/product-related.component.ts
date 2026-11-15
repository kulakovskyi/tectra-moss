import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { Product } from '@moss-api/products';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxCarousel, TxCarouselItemTemplate } from '@tectra-ng/ui/carousel';
import { TxImage } from '@tectra-ng/ui/image';
import {
  PRODUCT_IMAGE_HEIGHT,
  PRODUCT_IMAGE_WIDTH,
  PRODUCT_RELATED_RESPONSIVE,
  PRODUCT_RELATED_VISIBLE,
} from '../../data/product-detail.data';

@Component({
  selector: 'moss-product-related',
  imports: [RouterLink, TranslocoDirective, TxAmount, TxCarousel, TxCarouselItemTemplate, TxImage],
  templateUrl: './product-related.component.html',
  styleUrl: './product-related.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductRelatedComponent {
  readonly products = input.required<Product[]>();

  protected readonly visible = PRODUCT_RELATED_VISIBLE;
  protected readonly responsive = PRODUCT_RELATED_RESPONSIVE;
  protected readonly imageWidth = PRODUCT_IMAGE_WIDTH;
  protected readonly imageHeight = PRODUCT_IMAGE_HEIGHT;
}
