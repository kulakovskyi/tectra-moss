import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import { TxMentionItem, TxMentionTextarea } from '@tectra-ng/ui/mention-textarea';

@Component({
  selector: 'moss-inbox-reply',
  imports: [ReactiveFormsModule, TranslocoDirective, TxButton, TxMentionTextarea],
  templateUrl: './inbox-reply.component.html',
  styleUrl: './inbox-reply.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InboxReplyComponent {
  readonly control = input.required<FormControl<string>>();
  readonly people = input<TxMentionItem[]>([]);
  readonly isSending = input(false);

  readonly submitted = output<string[]>();

  protected readonly mentions = signal<string[]>([]);
}
