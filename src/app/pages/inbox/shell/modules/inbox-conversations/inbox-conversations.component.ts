import { TxSelectButton } from '@tectra-ng/ui/select-button';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxButton } from '@tectra-ng/ui/button';
import { TxIconField, TxInputIcon } from '@tectra-ng/ui/icon-field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { TxProgressSpinner } from '@tectra-ng/ui/progress-spinner';
import { TxTabItem } from '@tectra-ng/ui/tabs';
import { TxDebounceInput } from '@tectra-ng/utils/debounce-input';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { TxScrollEnd } from '@tectra-ng/utils/scroll-end';
import { InboxConversation, InboxFolder } from '@moss-api/inbox';
import { InboxConversationItemComponent } from '../inbox-conversation-item/inbox-conversation-item.component';

@Component({
  selector: 'moss-inbox-conversations',
  imports: [
    TxSelectButton,
    TranslocoDirective,
    TxEmptyState,
    TxButton,
    TxIconField,
    TxInputIcon,
    TxInput,
    TxMessage,
    TxMessageActions,
    TxProgressBar,
    TxProgressSpinner,
    TxDebounceInput,
    TxPluralFormPipe,
    TxScrollEnd,
    InboxConversationItemComponent,
  ],
  templateUrl: './inbox-conversations.component.html',
  styleUrl: './inbox-conversations.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InboxConversationsComponent {
  readonly conversations = input.required<InboxConversation[]>();
  readonly total = input.required<number>();
  readonly selectedId = input<string | null>(null);
  readonly search = input('');
  readonly folder = input.required<InboxFolder>();
  readonly tabs = input.required<TxTabItem[]>();
  readonly isFiltering = input(false);
  readonly isLoadingMore = input(false);
  readonly loadMoreError = input<unknown>();

  readonly searched = output<string>();
  readonly folderChanged = output<unknown>();
  readonly moreRequested = output();
  readonly searchCleared = output();
}
