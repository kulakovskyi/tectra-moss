import { TxCarouselResponsiveOption } from '@tectra-ng/ui/carousel';
import { TxGalleriaResponsiveOption } from '@tectra-ng/ui/galleria';

export const PRODUCT_SKU_MASK = 'aaa-9999';

export const PRODUCT_SKU_LETTERS = '[A-Za-z]';

export const PRODUCT_SKU_PATTERN = /^[A-Za-z]{3}-\d{4}$/;

export const PRODUCT_NAME_MAX_LENGTH = 80;

export const PRODUCT_DESCRIPTION_MAX_LENGTH = 240;

export const PRODUCT_MIN_PRICE = 0.01;

export const PRODUCT_MAX_PRICE = 100000;

export const PRODUCT_TAGS_MAX = 6;

export const PRODUCT_IMAGE_WIDTH = 1200;

export const PRODUCT_IMAGE_HEIGHT = 800;

export const PRODUCT_GALLERY_THUMBNAILS = 4;

export const PRODUCT_GALLERY_RESPONSIVE: TxGalleriaResponsiveOption[] = [
  { breakpoint: '560px', numVisible: 3 },
];

export const PRODUCT_RELATED_VISIBLE = 4;

export const PRODUCT_RELATED_RESPONSIVE: TxCarouselResponsiveOption[] = [
  { breakpoint: '1280px', numVisible: 3, numScroll: 1 },
  { breakpoint: '900px', numVisible: 2, numScroll: 1 },
  { breakpoint: '560px', numVisible: 1, numScroll: 1 },
];
