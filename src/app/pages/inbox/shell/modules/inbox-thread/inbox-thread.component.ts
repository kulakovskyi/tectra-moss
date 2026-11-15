import {
  ChangeDetectionStrategy,
  Component,
  afterRenderEffect,
  input,
  output,
  viewChild,
} from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxButton } from '@tectra-ng/ui/button';
import { TxMessage } from '@tectra-ng/ui/message';
import { TxScrollPanel } from '@tectra-ng/ui/scroll-panel';
import { TxTooltip } from '@tectra-ng/ui/tooltip';
import { InboxConversation, InboxThread } from '@moss-api/inbox';
import { InboxMessageComponent } from '../inbox-message/inbox-message.component';

@Component({
  selector: 'moss-inbox-thread',
  imports: [
    TranslocoDirective,
    TxAvatar,
    TxButton,
    TxMessage,
    TxScrollPanel,
    TxTooltip,
    InboxMessageComponent,
  ],
  templateUrl: './inbox-thread.component.html',
  styleUrl: './inbox-thread.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InboxThreadComponent {
  private readonly scrollPanel = viewChild.required(TxScrollPanel);

  readonly thread = input.required<InboxThread>();
  readonly people = input<readonly string[]>([]);
  readonly isUpdating = input(false);

  readonly closed = output();
  readonly readToggled = output<InboxConversation>();
  readonly archiveToggled = output<InboxConversation>();

  constructor() {
    afterRenderEffect({
      write: () => {
        this.thread();
        this.scrollPanel().scrollTop(Number.MAX_SAFE_INTEGER);
      },
    });
  }
}
