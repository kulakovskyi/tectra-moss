import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { buildHttpParams, retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
import { InboxApiService } from './inbox-api.service';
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

@Injectable({ providedIn: 'root' })
export class InboxHttpApiService extends InboxApiService {
  private httpClient = inject(HttpClient);
  private route = 'inbox';

  listConversations(query: InboxQuery): Observable<ListPage<InboxConversation>> {
    return this.httpClient
      .get<ListPage<InboxConversation>>(`${this.route}/conversations`, {
        params: buildHttpParams(query),
      })
      .pipe(retryHttpReads());
  }

  getInboxSummary(): Observable<InboxSummary> {
    return this.httpClient.get<InboxSummary>(`${this.route}/summary`).pipe(retryHttpReads());
  }

  getConversationThread(id: string): Observable<InboxThread> {
    return this.httpClient
      .get<InboxThread>(`${this.route}/conversations/${id}`)
      .pipe(retryHttpReads());
  }

  listInboxTeammates(): Observable<InboxTeammate[]> {
    return this.httpClient.get<InboxTeammate[]>(`${this.route}/teammates`).pipe(retryHttpReads());
  }

  replyToConversation(id: string, draft: InboxReplyDraft): Observable<InboxMessage> {
    return this.httpClient.post<InboxMessage>(`${this.route}/conversations/${id}/messages`, draft);
  }

  createConversation(draft: InboxMessageDraft): Observable<InboxConversation> {
    return this.httpClient.post<InboxConversation>(`${this.route}/conversations`, draft);
  }

  updateConversation(id: string, patch: InboxConversationPatch): Observable<InboxConversation> {
    return this.httpClient.patch<InboxConversation>(`${this.route}/conversations/${id}`, patch);
  }
}
