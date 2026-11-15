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
import { CompanyNote } from '@moss-api/companies';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { COMPANY_DETAIL_SKELETON_ROWS } from '../../data/company-detail.data';

@Component({
  selector: 'moss-company-notes',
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
  templateUrl: './company-notes.component.html',
  styleUrl: './company-notes.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompanyNotesComponent {
  protected readonly skeletonRows = COMPANY_DETAIL_SKELETON_ROWS;

  readonly notes = input<CompanyNote[]>();
  readonly error = input<unknown>();
  readonly control = input.required<FormControl<string>>();
  readonly isSaving = input(false);
  readonly deletingId = input<string | null>(null);
  readonly currentUserId = input<string | null>(null);

  readonly submitted = output();
  readonly deleted = output<CompanyNote>();
  readonly retried = output();
}
