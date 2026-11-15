import { ListQuery } from '@moss-api/shared/http';
import { InboxFolder } from './inbox-folder.enum';
import { InboxMessageDirection } from './inbox-message-direction.enum';

export interface InboxPerson {
  name: string;
  email: string;
  company: string | null;
}

export interface InboxConversation {
  id: string;
  subject: string;
  contact: InboxPerson;
  preview: string;
  unread: boolean;
  archived: boolean;
  messageCount: number;
  lastMessageAt: string;
}

export interface InboxMessage {
  id: string;
  conversationId: string;
  direction: InboxMessageDirection;
  author: InboxPerson;
  text: string;
  mentions: string[];
  sentAt: string;
}

export interface InboxThread {
  conversation: InboxConversation;
  messages: InboxMessage[];
}

export interface InboxTeammate {
  id: string;
  name: string;
  email: string;
}

export interface InboxSummary {
  unread: number;
  archived: number;
}

export interface InboxQuery extends ListQuery {
  folder: InboxFolder;
}

export interface InboxReplyDraft {
  text: string;
  mentions: string[];
}

export interface InboxMessageDraft {
  to: string;
  subject: string;
  text: string;
}

export interface InboxConversationPatch {
  unread?: boolean;
  archived?: boolean;
}
