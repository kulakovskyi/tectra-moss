import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TX_DATE_STYLES, TxDatePipe } from '@tectra-ng/utils/date';
import { InboxMessage, InboxMessageDirection } from '@moss-api/inbox';
import { splitMentions } from '../../functions/split-mentions';

@Component({
  selector: 'moss-inbox-message',
  imports: [TranslocoDirective, TxAvatar, TxDatePipe],
  templateUrl: './inbox-message.component.html',
  styleUrl: './inbox-message.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InboxMessageComponent {
  readonly message = input.required<InboxMessage>();
  readonly people = input<readonly string[]>([]);

  protected readonly TX_DATE_STYLES = TX_DATE_STYLES;
  protected readonly isOutgoing = computed(
    () => this.message().direction === InboxMessageDirection.Outgoing,
  );
  protected readonly segments = computed(() => splitMentions(this.message().text, this.people()));
}
