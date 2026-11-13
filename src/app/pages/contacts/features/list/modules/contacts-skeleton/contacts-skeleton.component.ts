import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TxSkeletonTable } from '@tectra-ng/ui/skeleton';
import { CONTACTS_PAGE_SIZE } from '@moss-pages/contacts/shared/contacts-state';
import { CONTACTS_SKELETON_COLUMNS } from '../../data/contacts-list.data';

@Component({
  selector: 'moss-contacts-skeleton',
  imports: [TxSkeletonTable],
  templateUrl: './contacts-skeleton.component.html',
  styleUrl: './contacts-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class ContactsSkeletonComponent {
  readonly rows = input(CONTACTS_PAGE_SIZE);

  protected readonly columns = CONTACTS_SKELETON_COLUMNS;
}
