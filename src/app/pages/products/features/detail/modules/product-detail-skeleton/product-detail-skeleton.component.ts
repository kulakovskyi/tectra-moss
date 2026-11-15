import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';

@Component({
  selector: 'moss-product-detail-skeleton',
  imports: [TxSkeleton],
  templateUrl: './product-detail-skeleton.component.html',
  styleUrl: './product-detail-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class ProductDetailSkeletonComponent {
  protected readonly fields = [1, 2, 3, 4, 5, 6];
  protected readonly thumbnails = [1, 2, 3, 4];
}
