import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TxSkeletonTable } from '@tectra-ng/ui/skeleton';
import { PRODUCTS_PAGE_SIZE, PRODUCTS_SKELETON_COLUMNS } from '../../data/products-list.data';

@Component({
  selector: 'moss-products-skeleton',
  imports: [TxSkeletonTable],
  templateUrl: './products-skeleton.component.html',
  styleUrl: './products-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class ProductsSkeletonComponent {
  readonly rows = input(PRODUCTS_PAGE_SIZE);

  protected readonly columns = PRODUCTS_SKELETON_COLUMNS;
}
