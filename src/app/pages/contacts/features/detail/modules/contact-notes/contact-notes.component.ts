import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxButton } from '@tectra-ng/ui/button';
import { TxMentionItem, TxMentionTextarea } from '@tectra-ng/ui/mention-textarea';
import { TxMessage } from '@tectra-ng/ui/message';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxTimeline, TxTimelineContent, TxTimelineMarker } from '@tectra-ng/ui/timeline';
import { ContactNote } from '@moss-api/contacts';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { CONTACT_DETAIL_SKELETON_ROWS, CONTACT_TIMELINE_PT } from '../../data/contact-detail.data';
import { ContactNoteItemComponent } from '../contact-note-item/contact-note-item.component';

@Component({
  selector: 'moss-contact-notes',
  imports: [
    ReactiveFormsModule,
    TranslocoDirective,
    TxEmptyState,
    TxAvatar,
    TxButton,
    TxMentionTextarea,
    TxMessage,
    TxSkeleton,
    TxTimeline,
    TxTimelineContent,
    TxTimelineMarker,
    ErrorMessagePipe,
    ContactNoteItemComponent,
  ],
  templateUrl: './contact-notes.component.html',
  styleUrl: './contact-notes.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactNotesComponent {
  protected readonly skeletonRows = CONTACT_DETAIL_SKELETON_ROWS;
  protected readonly timelinePt = CONTACT_TIMELINE_PT;

  readonly notes = input<ContactNote[]>();
  readonly error = input<unknown>();
  readonly people = input<TxMentionItem[]>([]);
  readonly control = input.required<FormControl<string>>();
  readonly isSaving = input(false);
  readonly deletingId = input<string | null>(null);
  readonly currentUserId = input<string | null>(null);

  readonly submitted = output();
  readonly deleted = output<ContactNote>();
  readonly retried = output();

  protected readonly peopleNames = computed(() => this.people().map((person) => person.label));
}
