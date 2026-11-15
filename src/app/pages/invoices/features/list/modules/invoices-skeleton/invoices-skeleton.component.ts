import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TxSkeletonTable } from '@tectra-ng/ui/skeleton';
import { INVOICES_PAGE_SIZE, INVOICES_SKELETON_COLUMNS } from '../../data/invoices-list.data';

@Component({
  selector: 'moss-invoices-skeleton',
  imports: [TxSkeletonTable],
  templateUrl: './invoices-skeleton.component.html',
  styleUrl: './invoices-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class InvoicesSkeletonComponent {
  readonly rows = input(INVOICES_PAGE_SIZE);

  protected readonly columns = INVOICES_SKELETON_COLUMNS;
}
