import { InboxConversation, InboxFolder } from '@moss-api/inbox';
import { InboxList } from '../types/inbox-list.interface';

export function placeConversation(
  list: InboxList,
  conversation: InboxConversation,
  folder: InboxFolder,
): InboxList {
  const others = list.items.filter((item) => item.id !== conversation.id);
  const belongs =
    folder === InboxFolder.Archived
      ? conversation.archived
      : !conversation.archived && (folder === InboxFolder.All || conversation.unread);
  const items = belongs
    ? [...others, conversation].sort((a, b) => b.lastMessageAt.localeCompare(a.lastMessageAt))
    : others;
  const wasListed = others.length !== list.items.length;
  const total = list.total + (belongs ? 1 : 0) - (wasListed ? 1 : 0);
  return { items, total };
}
