import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { ContactNote } from '@moss-api/contacts';
import { splitMentions } from '../../functions/split-mentions';

@Component({
  selector: 'moss-contact-note-item',
  imports: [TranslocoDirective, TxButton, TxRelativeTimePipe],
  templateUrl: './contact-note-item.component.html',
  styleUrl: './contact-note-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactNoteItemComponent {
  readonly note = input.required<ContactNote>();
  readonly people = input<readonly string[]>([]);
  readonly isDeleting = input(false);
  readonly canDelete = input(false);

  readonly deleted = output<ContactNote>();

  protected readonly segments = computed(() => splitMentions(this.note().text, this.people()));
}
