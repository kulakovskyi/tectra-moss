import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Injector,
  computed,
  effect,
  inject,
  input,
  untracked,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxDialogService } from '@tectra-ng/ui/dialog';
import { TxMenuItem, TxMenuItemEvent } from '@tectra-ng/ui/menu';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxSpeedDial } from '@tectra-ng/ui/speed-dial';
import { TxTabItem, TxTabValue } from '@tectra-ng/ui/tabs';
import { filter } from 'rxjs';
import { InboxConversation, InboxFolder } from '@moss-api/inbox';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { INBOX_FOLDERS, INBOX_QUICK_ACTIONS } from '../../data/inbox.data';
import { INBOX_SCOPE } from '../../data/inbox-scope.data';
import { toInboxFolder } from '../../functions/to-inbox-folder';
import { InboxComposeDialogComponent } from '../../modals/inbox-compose-dialog/inbox-compose-dialog.component';
import { provideInboxPageScope } from '../../providers/transloco.provider';
import { InboxService } from '../../services/inbox.service';
import { InboxComposeData } from '../../types/inbox-compose-data.interface';
import { InboxQuickAction } from '../../types/inbox-quick-action.enum';
import { InboxConversationsComponent } from '../inbox-conversations/inbox-conversations.component';
import { InboxReplyComponent } from '../inbox-reply/inbox-reply.component';
import { InboxSkeletonComponent } from '../inbox-skeleton/inbox-skeleton.component';
import { InboxThreadComponent } from '../inbox-thread/inbox-thread.component';

@Component({
  selector: 'moss-inbox-page',
  imports: [
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxButton,
    TxMessage,
    TxMessageActions,
    TxSkeleton,
    TxSpeedDial,
    ErrorMessagePipe,
    InboxConversationsComponent,
    InboxReplyComponent,
    InboxSkeletonComponent,
    InboxThreadComponent,
  ],
  providers: [provideInboxPageScope(), InboxService],
  templateUrl: './inbox-page.component.html',
  styleUrl: './inbox-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InboxPageComponent {
  private inboxService = inject(InboxService);
  private txDialogService = inject(TxDialogService);
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  private injector = inject(Injector);
  private destroyRef = inject(DestroyRef);

  private folderTexts = translateObjectSignal('folders', {}, INBOX_SCOPE);
  private quickActionTexts = translateObjectSignal('quickActions', {}, INBOX_SCOPE);

  readonly to = input<string>();

  protected readonly filters = this.inboxService.filters;
  protected readonly conversations = this.inboxService.conversations;
  protected readonly total = this.inboxService.total;
  protected readonly hasList = this.inboxService.hasList;
  protected readonly listError = this.inboxService.listError;
  protected readonly isFiltering = this.inboxService.isFiltering;
  protected readonly isLoadingMore = this.inboxService.isLoadingMore;
  protected readonly isInboxEmpty = this.inboxService.isInboxEmpty;
  protected readonly conversationId = this.inboxService.conversationId;
  protected readonly thread = this.inboxService.thread;
  protected readonly mentionPeople = this.inboxService.mentionPeople;
  protected readonly teammateNames = this.inboxService.teammateNames;
  protected readonly isSendingReply = this.inboxService.isSendingReply;
  protected readonly updatingId = this.inboxService.updatingId;

  protected readonly replyControl = new FormControl('', { nonNullable: true });

  protected readonly tabs = computed<TxTabItem[]>(() => {
    const texts = this.folderTexts();
    const summary = this.inboxService.summary.hasValue()
      ? this.inboxService.summary.value()
      : undefined;
    return INBOX_FOLDERS.map((folder) => ({
      value: folder,
      label: texts?.[folder] ?? '',
      badge: folder === InboxFolder.Unread ? summary?.unread || null : null,
    }));
  });

  protected readonly quickActions = computed<TxMenuItem[]>(() => {
    const texts = this.quickActionTexts();
    return INBOX_QUICK_ACTIONS.map((item) => ({
      id: item.action,
      label: texts?.[item.action] ?? '',
      icon: item.icon,
    }));
  });

  constructor() {
    effect(() => {
      this.conversationId();
      untracked(() => this.replyControl.reset());
    });
    effect(() => {
      const to = this.to();
      if (to) {
        untracked(() => this.openCompose(to));
      }
    });
  }

  changeSearch(search: string): void {
    this.inboxService.updateFilters({ search });
  }

  changeFolder(value: TxTabValue | undefined): void {
    this.inboxService.updateFilters({ folder: toInboxFolder(value) });
  }

  clearSearch(): void {
    this.inboxService.updateFilters({ search: '' });
  }

  loadMoreConversations(): void {
    this.inboxService.loadMoreConversations();
  }

  reloadConversations(): void {
    this.inboxService.reloadConversations();
  }

  reloadThread(): void {
    this.inboxService.reloadThread();
  }

  runQuickAction(event: TxMenuItemEvent): void {
    const item = INBOX_QUICK_ACTIONS.find((action) => action.action === event.item.id);
    if (item?.action === InboxQuickAction.Message) {
      this.openCompose('');
    } else if (item?.route) {
      void this.router.navigateByUrl(item.route);
    }
  }

  openCompose(to: string): void {
    this.txDialogService
      .open<InboxComposeDialogComponent, InboxComposeData, string>(InboxComposeDialogComponent, {
        data: { to },
        injector: this.injector,
      })
      .closed.pipe(
        filter((id): id is string => !!id),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((id) => this.openConversation(id));
    if (this.to()) {
      void this.router.navigate([], {
        relativeTo: this.activatedRoute,
        queryParams: { to: null },
        queryParamsHandling: 'merge',
        replaceUrl: true,
      });
    }
  }

  openConversation(id: string | null): void {
    void this.router.navigate([], {
      relativeTo: this.activatedRoute,
      queryParams: { conversation: id },
      queryParamsHandling: 'merge',
    });
  }

  toggleConversationRead(conversation: InboxConversation): void {
    this.inboxService
      .toggleConversationRead(conversation)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe();
  }

  archiveConversation(conversation: InboxConversation): void {
    this.inboxService
      .archiveConversation(conversation, () => this.restoreConversation(conversation))
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((updated) => {
        if (updated.archived && this.filters.value().folder !== InboxFolder.Archived) {
          this.openConversation(null);
        }
      });
  }

  restoreConversation(conversation: InboxConversation): void {
    this.inboxService
      .restoreConversation(conversation)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((restored) => this.openConversation(restored.id));
  }

  sendReply(mentions: string[]): void {
    const id = this.conversationId();
    if (!id) {
      return;
    }
    this.inboxService
      .replyToConversation(id, { text: this.replyControl.value, mentions })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.replyControl.reset());
  }
}
