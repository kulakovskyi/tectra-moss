import { InboxMessageDirection } from './inbox-message-direction.enum';

export interface InboxThreadTemplate {
  subject: string;
  messages: readonly { direction: InboxMessageDirection; text: string }[];
}
