import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxBadge } from '@tectra-ng/ui/badge';
import { TxHighlightText } from '@tectra-ng/ui/highlight-text';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { InboxConversation } from '@moss-api/inbox';

@Component({
  selector: 'moss-inbox-conversation-item',
  imports: [RouterLink, TranslocoDirective, TxAvatar, TxBadge, TxHighlightText, TxRelativeTimePipe],
  templateUrl: './inbox-conversation-item.component.html',
  styleUrl: './inbox-conversation-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InboxConversationItemComponent {
  readonly conversation = input.required<InboxConversation>();
  readonly active = input(false);
  readonly search = input('');
}
