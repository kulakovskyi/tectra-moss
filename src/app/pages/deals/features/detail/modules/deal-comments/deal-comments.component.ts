import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxButton } from '@tectra-ng/ui/button';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxTextarea } from '@tectra-ng/ui/textarea';
import { TxTimeline, TxTimelineContent, TxTimelineMarker } from '@tectra-ng/ui/timeline';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { DealComment } from '@moss-api/deals';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { DEAL_DETAIL_SKELETON_ROWS } from '../../data/deal-detail.data';

@Component({
  selector: 'moss-deal-comments',
  imports: [
    ReactiveFormsModule,
    TranslocoDirective,
    TxEmptyState,
    TxAvatar,
    TxButton,
    TxMessage,
    TxMessageActions,
    TxSkeleton,
    TxTextarea,
    TxTimeline,
    TxTimelineContent,
    TxTimelineMarker,
    TxRelativeTimePipe,
    ErrorMessagePipe,
  ],
  templateUrl: './deal-comments.component.html',
  styleUrl: './deal-comments.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DealCommentsComponent {
  protected readonly skeletonRows = DEAL_DETAIL_SKELETON_ROWS;

  readonly comments = input<DealComment[]>();
  readonly error = input<unknown>();
  readonly control = input.required<FormControl<string>>();
  readonly isSaving = input(false);

  readonly submitted = output();
  readonly retried = output();
}
