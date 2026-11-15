import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
import {
  InboxConversation,
  InboxConversationPatch,
  InboxMessage,
  InboxMessageDraft,
  InboxQuery,
  InboxReplyDraft,
  InboxSummary,
  InboxTeammate,
  InboxThread,
} from '../dto/inbox.dto';

export abstract class InboxApiService {
  abstract listConversations(query: InboxQuery): Observable<ListPage<InboxConversation>>;
  abstract getInboxSummary(): Observable<InboxSummary>;
  abstract getConversationThread(id: string): Observable<InboxThread>;
  abstract listInboxTeammates(): Observable<InboxTeammate[]>;
  abstract replyToConversation(id: string, draft: InboxReplyDraft): Observable<InboxMessage>;
  abstract createConversation(draft: InboxMessageDraft): Observable<InboxConversation>;
  abstract updateConversation(
    id: string,
    patch: InboxConversationPatch,
  ): Observable<InboxConversation>;
}
