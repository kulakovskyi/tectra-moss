import { InboxFolder } from '@moss-api/inbox';
import { InboxFilters } from '../types/inbox-filters.interface';
import { InboxQuickAction } from '../types/inbox-quick-action.enum';
import { InboxQuickActionItem } from '../types/inbox-quick-action-item.interface';

export const INBOX_PAGE_SIZE = 10;

export const INBOX_INITIAL_FILTERS: InboxFilters = {
  folder: InboxFolder.All,
  search: '',
};

export const INBOX_FOLDERS: readonly InboxFolder[] = [
  InboxFolder.All,
  InboxFolder.Unread,
  InboxFolder.Archived,
];

export const INBOX_SKELETON_ROWS = [1, 2, 3, 4, 5, 6];

export const INBOX_SKELETON_MESSAGES = [1, 2, 3];

export const INBOX_QUICK_ACTIONS: readonly InboxQuickActionItem[] = [
  { action: InboxQuickAction.Message, icon: 'envelope', route: null },
  { action: InboxQuickAction.Task, icon: 'list-check', route: '/tasks' },
  { action: InboxQuickAction.Meeting, icon: 'calendar-plus', route: '/calendar' },
  { action: InboxQuickAction.Contact, icon: 'user-plus', route: '/contacts/new' },
];

export const INBOX_EMAIL_DOMAINS: readonly string[] = [
  'acme.example.com',
  'northwind.example.com',
  'globex.example.com',
  'initech.example.com',
  'example.com',
];

export const INBOX_UNDO_TOAST_LIFE = 6000;
