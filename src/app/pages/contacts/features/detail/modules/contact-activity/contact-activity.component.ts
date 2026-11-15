import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxIcon } from '@tectra-ng/icons';
import { TxButton } from '@tectra-ng/ui/button';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxTimeline, TxTimelineContent, TxTimelineMarker } from '@tectra-ng/ui/timeline';
import { ContactActivity } from '@moss-api/contacts';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import {
  CONTACT_ACTIVITY_ICONS,
  CONTACT_DETAIL_SKELETON_ROWS,
} from '../../data/contact-detail.data';
import { ContactActivityItemComponent } from '../contact-activity-item/contact-activity-item.component';

@Component({
  selector: 'moss-contact-activity',
  imports: [
    TranslocoDirective,
    TxEmptyState,
    TxIcon,
    TxButton,
    TxMessage,
    TxMessageActions,
    TxSkeleton,
    TxTimeline,
    TxTimelineContent,
    TxTimelineMarker,
    ErrorMessagePipe,
    ContactActivityItemComponent,
  ],
  templateUrl: './contact-activity.component.html',
  styleUrl: './contact-activity.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactActivityComponent {
  protected readonly skeletonRows = CONTACT_DETAIL_SKELETON_ROWS;
  protected readonly activityIcons = CONTACT_ACTIVITY_ICONS;

  readonly activity = input<ContactActivity[]>();
  readonly error = input<unknown>();

  readonly retried = output();
}
