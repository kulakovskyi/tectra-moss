import { Injectable, inject, signal } from '@angular/core';
import { Observable, defer, map, shareReplay, switchMap, tap } from 'rxjs';
import {
  ListPage,
  MockBackendService,
  mockListPage,
  notFoundError,
  unauthorizedError,
  validationError,
} from '@moss-api/shared/http';
import { SessionTokenService } from '@moss-api/shared/session';
import { InboxApiService } from './inbox-api.service';
import {
  InboxConversation,
  InboxConversationPatch,
  InboxMessage,
  InboxMessageDraft,
  InboxPerson,
  InboxQuery,
  InboxReplyDraft,
  InboxSummary,
  InboxTeammate,
  InboxThread,
} from '../dto/inbox.dto';
import { InboxFolder } from '../dto/inbox-folder.enum';
import { InboxMessageDirection } from '../dto/inbox-message-direction.enum';

@Injectable({ providedIn: 'root' })
export class InboxMockApiService extends InboxApiService {
  private mockBackendService = inject(MockBackendService);
  private sessionTokenService = inject(SessionTokenService);
  private readonly conversations = signal<InboxConversation[]>([]);
  private readonly messages = signal<InboxMessage[]>([]);
  private readonly teammates = signal<readonly InboxTeammate[]>([]);
  private readonly ready = defer(() => import('../data/inbox-fixtures.data')).pipe(
    tap((data) => {
      const fixtures = data.createInboxFixtures(Date.now());
      this.conversations.set(fixtures.conversations);
      this.messages.set(fixtures.messages);
      this.teammates.set(data.INBOX_TEAMMATES);
    }),
    map(() => true),
    shareReplay(1),
  );

  listConversations(query: InboxQuery): Observable<ListPage<InboxConversation>> {
    return this.answer(() => {
      const search = query.search.trim().toLowerCase();
      return mockListPage(
        this.mockBackendService.visibleRows(this.conversations()),
        { ...query, search: '' },
        {
          searchIn: [],
          filter: (conversation) =>
            this.inFolder(conversation, query.folder) &&
            (!search ||
              [
                conversation.subject,
                conversation.preview,
                conversation.contact.name,
                conversation.contact.company ?? '',
              ].some((value) => value.toLowerCase().includes(search))),
        },
      );
    });
  }

  getInboxSummary(): Observable<InboxSummary> {
    return this.answer(() => {
      const visible = this.mockBackendService.visibleRows(this.conversations());
      return {
        unread: visible.filter((item) => this.inFolder(item, InboxFolder.Unread)).length,
        archived: visible.filter((item) => item.archived).length,
      };
    });
  }

  getConversationThread(id: string): Observable<InboxThread> {
    return this.answer(() => ({
      conversation: this.findConversation(id),
      messages: this.messages()
        .filter((message) => message.conversationId === id)
        .sort((a, b) => a.sentAt.localeCompare(b.sentAt)),
    }));
  }

  listInboxTeammates(): Observable<InboxTeammate[]> {
    return this.answer(() => [...this.teammates()]);
  }

  replyToConversation(id: string, draft: InboxReplyDraft): Observable<InboxMessage> {
    return this.answer(() => {
      const conversation = this.findConversation(id);
      const text = draft.text.trim();
      if (!text) {
        throw validationError({ text: 'required' });
      }
      const message = this.createMessage(id, text, draft.mentions);
      this.messages.update((messages) => [...messages, message]);
      this.saveConversation({
        ...conversation,
        preview: text,
        unread: false,
        archived: false,
        messageCount: conversation.messageCount + 1,
        lastMessageAt: message.sentAt,
      });
      return message;
    });
  }

  createConversation(draft: InboxMessageDraft): Observable<InboxConversation> {
    return this.answer(() => {
      const email = draft.to.trim().toLowerCase();
      const subject = draft.subject.trim();
      const text = draft.text.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw validationError({ to: 'invalid' });
      }
      if (!subject || !text) {
        throw validationError(subject ? { text: 'required' } : { subject: 'required' });
      }
      const id = this.mockBackendService.nextId('conversation');
      const message = this.createMessage(id, text, []);
      const conversation: InboxConversation = {
        id,
        subject,
        contact: this.findPerson(email),
        preview: text,
        unread: false,
        archived: false,
        messageCount: 1,
        lastMessageAt: message.sentAt,
      };
      this.messages.update((messages) => [...messages, message]);
      this.conversations.update((conversations) => [conversation, ...conversations]);
      return conversation;
    });
  }

  updateConversation(id: string, patch: InboxConversationPatch): Observable<InboxConversation> {
    return this.answer(() => {
      const conversation = { ...this.findConversation(id), ...patch };
      this.saveConversation(conversation);
      return conversation;
    });
  }

  private answer<T>(answer: () => T): Observable<T> {
    return this.ready.pipe(switchMap(() => this.mockBackendService.respond(answer)));
  }

  private inFolder(conversation: InboxConversation, folder: InboxFolder): boolean {
    if (folder === InboxFolder.Archived) {
      return conversation.archived;
    }
    return !conversation.archived && (folder === InboxFolder.All || conversation.unread);
  }

  private createMessage(conversationId: string, text: string, mentions: string[]): InboxMessage {
    const teammate = this.currentTeammate();
    return {
      id: this.mockBackendService.nextId('message'),
      conversationId,
      direction: InboxMessageDirection.Outgoing,
      author: { name: teammate.name, email: teammate.email, company: null },
      text,
      mentions,
      sentAt: this.mockBackendService.now(),
    };
  }

  private saveConversation(conversation: InboxConversation): void {
    this.conversations.update((conversations) =>
      conversations
        .map((item) => (item.id === conversation.id ? conversation : item))
        .sort((a, b) => b.lastMessageAt.localeCompare(a.lastMessageAt)),
    );
  }

  private findPerson(email: string): InboxPerson {
    const known = this.conversations().find((item) => item.contact.email === email);
    return known?.contact ?? { name: email.split('@')[0], email, company: null };
  }

  private currentTeammate(): InboxTeammate {
    const userId = this.sessionTokenService.value()?.replace('mock.', '');
    const teammate = this.teammates().find((item) => item.id === userId);
    if (!teammate) {
      throw unauthorizedError();
    }
    return teammate;
  }

  private findConversation(id: string): InboxConversation {
    const conversation = this.conversations().find((item) => item.id === id);
    if (!conversation) {
      throw notFoundError();
    }
    return conversation;
  }
}
