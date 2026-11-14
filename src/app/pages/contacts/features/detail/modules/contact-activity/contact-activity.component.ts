import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxIcon } from '@tectra-ng/icons';
import { TxButton } from '@tectra-ng/ui/button';
import { TxMessage } from '@tectra-ng/ui/message';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxTimeline, TxTimelineContent, TxTimelineMarker } from '@tectra-ng/ui/timeline';
import { ContactActivity } from '@moss-api/contacts';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { CONTACT_DETAIL_SKELETON_ROWS, CONTACT_TIMELINE_PT } from '../../data/contact-detail.data';
import { ContactActivityIconPipe } from '../../pipes/contact-activity-icon.pipe';
import { ContactActivityItemComponent } from '../contact-activity-item/contact-activity-item.component';

@Component({
  selector: 'moss-contact-activity',
  imports: [
    TranslocoDirective,
    TxEmptyState,
    TxIcon,
    TxButton,
    TxMessage,
    TxSkeleton,
    TxTimeline,
    TxTimelineContent,
    TxTimelineMarker,
    ErrorMessagePipe,
    ContactActivityIconPipe,
    ContactActivityItemComponent,
  ],
  templateUrl: './contact-activity.component.html',
  styleUrl: './contact-activity.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactActivityComponent {
  protected readonly skeletonRows = CONTACT_DETAIL_SKELETON_ROWS;
  protected readonly timelinePt = CONTACT_TIMELINE_PT;

  readonly activity = input<ContactActivity[]>();
  readonly error = input<unknown>();

  readonly retried = output();
}
