import { TxIconName } from '@tectra-ng/icons';
import { InboxQuickAction } from './inbox-quick-action.enum';

export interface InboxQuickActionItem {
  action: InboxQuickAction;
  icon: TxIconName;
  route: string | null;
}
