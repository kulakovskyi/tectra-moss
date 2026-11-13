import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { CONTACT_DETAIL_SKELETON_FACTS } from '../../data/contact-detail.data';

@Component({
  selector: 'moss-contact-detail-skeleton',
  imports: [TxSkeleton],
  templateUrl: './contact-detail-skeleton.component.html',
  styleUrl: './contact-detail-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class ContactDetailSkeletonComponent {
  protected readonly facts = CONTACT_DETAIL_SKELETON_FACTS;
}
