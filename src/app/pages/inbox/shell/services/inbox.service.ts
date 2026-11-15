import { Injectable, computed, inject, linkedSignal, signal } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { translateSignal } from '@jsverse/transloco';
import { TxMentionItem } from '@tectra-ng/ui/mention-textarea';
import { TxToastService } from '@tectra-ng/ui/toast';
import { txFilterState } from '@tectra-ng/utils/filter-state';
import { EMPTY, Observable, catchError, finalize, map, of, switchMap, tap } from 'rxjs';
import {
  InboxApiService,
  InboxConversation,
  InboxMessage,
  InboxMessageDraft,
  InboxReplyDraft,
  InboxThread,
} from '@moss-api/inbox';
import { isApiError } from '@moss-api/shared/http';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import { INBOX_INITIAL_FILTERS, INBOX_PAGE_SIZE, INBOX_UNDO_TOAST_LIFE } from '../data/inbox.data';
import { INBOX_SCOPE } from '../data/inbox-scope.data';
import { placeConversation } from '../functions/place-conversation';
import { InboxFilters } from '../types/inbox-filters.interface';
import { InboxList } from '../types/inbox-list.interface';
import { InboxLoad } from '../types/inbox-load.interface';

@Injectable()
export class InboxService {
  private inboxApiService = inject(InboxApiService);
  private apiErrorsService = inject(ApiErrorsService);
  private txToastService = inject(TxToastService);
  private activatedRoute = inject(ActivatedRoute);

  private archivedToast = translateSignal('toasts.archived', {}, INBOX_SCOPE);
  private restoredToast = translateSignal('toasts.restored', {}, INBOX_SCOPE);
  private markedReadToast = translateSignal('toasts.markedRead', {}, INBOX_SCOPE);
  private markedUnreadToast = translateSignal('toasts.markedUnread', {}, INBOX_SCOPE);
  private replySentToast = translateSignal('toasts.replySent', {}, INBOX_SCOPE);
  private messageSentToast = translateSignal('toasts.messageSent', {}, INBOX_SCOPE);
  private undoLabel = translateSignal('actions.undo', {}, INBOX_SCOPE);

  readonly filters = txFilterState<InboxFilters>({
    key: 'moss.inbox.filters',
    initial: INBOX_INITIAL_FILTERS,
    url: true,
  });

  private readonly page = linkedSignal({
    source: () => this.filters.value(),
    computation: () => 1,
  });

  private readonly conversationsPage = rxResource({
    params: () => ({ ...this.filters.value(), page: this.page() }),
    stream: ({ params }) =>
      this.inboxApiService
        .listConversations({
          ...params,
          limit: INBOX_PAGE_SIZE,
          sortField: 'lastMessageAt',
          sortOrder: 'desc',
        })
        .pipe(map((result): InboxLoad => ({ page: params.page, result }))),
  });

  private readonly list = linkedSignal<InboxLoad | undefined, InboxList | undefined>({
    source: () => (this.conversationsPage.hasValue() ? this.conversationsPage.value() : undefined),
    computation: (load, previous) => {
      if (!load) {
        return previous?.value;
      }
      if (load.page === 1 || !previous?.value) {
        return { items: load.result.items, total: load.result.total };
      }
      const known = new Set(previous.value.items.map((item) => item.id));
      return {
        items: [
          ...previous.value.items,
          ...load.result.items.filter((item) => !known.has(item.id)),
        ],
        total: load.result.total,
      };
    },
  });

  readonly summary = rxResource({
    stream: () => this.inboxApiService.getInboxSummary(),
  });

  readonly teammates = rxResource({
    stream: () => this.inboxApiService.listInboxTeammates(),
  });

  readonly conversationId = toSignal(
    this.activatedRoute.queryParamMap.pipe(map((params) => params.get('conversation'))),
    { initialValue: null },
  );

  readonly thread = rxResource({
    params: () => this.conversationId() ?? undefined,
    stream: ({ params }) =>
      this.inboxApiService
        .getConversationThread(params)
        .pipe(switchMap((thread) => this.markThreadRead(thread))),
  });

  readonly conversations = computed(() => this.list()?.items ?? []);
  readonly total = computed(() => this.list()?.total ?? 0);
  readonly hasList = computed(() => this.list() !== undefined);
  readonly isListLoading = this.conversationsPage.isLoading;
  readonly listError = this.conversationsPage.error;
  readonly isLoadingMore = computed(() => this.conversationsPage.isLoading() && this.page() > 1);
  readonly isFiltering = computed(() => this.conversationsPage.isLoading() && this.page() === 1);
  readonly isInboxEmpty = computed(
    () =>
      this.list()?.total === 0 && this.filters.isInitial() && !this.conversationsPage.isLoading(),
  );
  readonly mentionPeople = computed<TxMentionItem[]>(() =>
    (this.teammates.hasValue() ? this.teammates.value() : []).map((teammate) => ({
      label: teammate.name,
      value: teammate.id,
      description: teammate.email,
    })),
  );
  readonly teammateNames = computed(() => this.mentionPeople().map((person) => person.label));
  readonly isSendingReply = signal(false);
  readonly isSendingMessage = signal(false);
  readonly updatingId = signal<string | null>(null);
  readonly composeErrors = signal<Record<string, string>>({});

  updateFilters(patch: Partial<InboxFilters>): void {
    this.filters.patch(patch);
  }

  resetFilters(): void {
    this.filters.reset();
  }

  loadMoreConversations(): void {
    if (this.conversationsPage.error()) {
      this.conversationsPage.reload();
      return;
    }
    if (!this.conversationsPage.isLoading() && this.conversations().length < this.total()) {
      this.page.update((page) => page + 1);
    }
  }

  reloadConversations(): void {
    this.page.set(1);
    this.conversationsPage.reload();
    this.summary.reload();
  }

  reloadThread(): void {
    this.thread.reload();
  }

  toggleConversationRead(conversation: InboxConversation): Observable<InboxConversation> {
    const unread = !conversation.unread;
    return this.updateConversation(conversation, { unread }).pipe(
      tap((updated) => {
        this.patchConversation(updated);
        this.txToastService.success(unread ? this.markedUnreadToast() : this.markedReadToast());
      }),
    );
  }

  archiveConversation(
    conversation: InboxConversation,
    undo: () => void,
  ): Observable<InboxConversation> {
    return this.updateConversation(conversation, { archived: !conversation.archived }).pipe(
      tap((updated) => {
        this.placeConversation(updated);
        if (updated.archived) {
          this.txToastService.show({
            severity: 'success',
            text: this.archivedToast(),
            life: INBOX_UNDO_TOAST_LIFE,
            actions: [{ label: this.undoLabel(), run: () => undo() }],
          });
        } else {
          this.txToastService.success(this.restoredToast());
        }
      }),
    );
  }

  restoreConversation(conversation: InboxConversation): Observable<InboxConversation> {
    return this.updateConversation(conversation, { archived: false }).pipe(
      tap((updated) => {
        this.placeConversation(updated);
        this.txToastService.success(this.restoredToast());
      }),
    );
  }

  replyToConversation(id: string, draft: InboxReplyDraft): Observable<InboxMessage> {
    this.isSendingReply.set(true);
    return this.inboxApiService.replyToConversation(id, draft).pipe(
      tap((message) => {
        this.thread.update((thread) =>
          thread && thread.conversation.id === id
            ? {
                conversation: this.repliedConversation(thread.conversation, message),
                messages: [...thread.messages, message],
              }
            : thread,
        );
        const conversation = this.thread.value()?.conversation;
        if (conversation) {
          this.placeConversation(conversation);
        }
        this.txToastService.success(this.replySentToast());
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isSendingReply.set(false)),
    );
  }

  sendNewMessage(draft: InboxMessageDraft): Observable<InboxConversation> {
    this.isSendingMessage.set(true);
    this.composeErrors.set({});
    return this.inboxApiService.createConversation(draft).pipe(
      tap((conversation) => {
        this.placeConversation(conversation);
        this.summary.reload();
        this.txToastService.success(this.messageSentToast());
      }),
      catchError((error: unknown) => {
        if (isApiError(error) && Object.keys(error.fieldErrors).length) {
          this.composeErrors.set(error.fieldErrors);
        } else {
          this.apiErrorsService.toast(error);
        }
        return EMPTY;
      }),
      finalize(() => this.isSendingMessage.set(false)),
    );
  }

  clearComposeErrors(): void {
    this.composeErrors.set({});
  }

  private updateConversation(
    conversation: InboxConversation,
    patch: Partial<Pick<InboxConversation, 'unread' | 'archived'>>,
  ): Observable<InboxConversation> {
    this.updatingId.set(conversation.id);
    return this.inboxApiService.updateConversation(conversation.id, patch).pipe(
      tap((updated) => {
        this.thread.update((thread) =>
          thread && thread.conversation.id === updated.id
            ? { ...thread, conversation: updated }
            : thread,
        );
        this.summary.reload();
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.updatingId.set(null)),
    );
  }

  private markThreadRead(thread: InboxThread): Observable<InboxThread> {
    if (!thread.conversation.unread) {
      return of(thread);
    }
    return this.inboxApiService.updateConversation(thread.conversation.id, { unread: false }).pipe(
      map((conversation) => ({ ...thread, conversation })),
      tap((read) => {
        this.patchConversation(read.conversation);
        this.summary.reload();
      }),
      catchError(() => of(thread)),
    );
  }

  private repliedConversation(
    conversation: InboxConversation,
    message: InboxMessage,
  ): InboxConversation {
    return {
      ...conversation,
      preview: message.text,
      unread: false,
      archived: false,
      messageCount: conversation.messageCount + 1,
      lastMessageAt: message.sentAt,
    };
  }

  private patchConversation(conversation: InboxConversation): void {
    this.list.update((list) =>
      list
        ? {
            ...list,
            items: list.items.map((item) => (item.id === conversation.id ? conversation : item)),
          }
        : list,
    );
  }

  private placeConversation(conversation: InboxConversation): void {
    const folder = this.filters.value().folder;
    this.list.update((list) => (list ? placeConversation(list, conversation, folder) : list));
  }
}
