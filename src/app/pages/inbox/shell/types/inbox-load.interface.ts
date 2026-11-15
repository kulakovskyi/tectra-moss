import { InboxConversation } from '@moss-api/inbox';
import { ListPage } from '@moss-api/shared/http';

export interface InboxLoad {
  page: number;
  result: ListPage<InboxConversation>;
}
