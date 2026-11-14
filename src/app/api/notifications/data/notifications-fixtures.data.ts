import { MS_IN_DAY, MS_IN_HOUR, MS_IN_MINUTE } from '@tectra-ng/utils/date';
import { UserNotification } from '../dto/user-notification.dto';
import { NotificationKind } from '../dto/notification-kind.enum';

const NOTIFICATION_SEEDS: readonly (Omit<UserNotification, 'id' | 'createdAt'> & {
  ageMs: number;
})[] = [
  {
    kind: NotificationKind.Mention,
    actor: 'Priya Nair',
    target: 'Northwind renewal',
    link: '/deals',
    read: false,
    ageMs: 4 * MS_IN_MINUTE,
  },
  {
    kind: NotificationKind.DealWon,
    actor: 'Daniel Reyes',
    target: 'Acme Corp expansion',
    link: '/deals',
    read: false,
    ageMs: 38 * MS_IN_MINUTE,
  },
  {
    kind: NotificationKind.ContactAssigned,
    actor: 'Tom Becker',
    target: 'Ella Lindqvist',
    link: '/contacts',
    read: false,
    ageMs: 2 * MS_IN_HOUR,
  },
  {
    kind: NotificationKind.TaskDue,
    actor: null,
    target: 'Send the Globex proposal',
    link: '/tasks',
    read: false,
    ageMs: 3 * MS_IN_HOUR,
  },
  {
    kind: NotificationKind.Mention,
    actor: 'Tom Becker',
    target: 'Q4 pipeline review',
    link: '/reports/pipeline',
    read: false,
    ageMs: 5 * MS_IN_HOUR,
  },
  {
    kind: NotificationKind.InvoicePaid,
    actor: 'Initech',
    target: 'INV-2048',
    link: '/companies',
    read: true,
    ageMs: 9 * MS_IN_HOUR,
  },
  {
    kind: NotificationKind.Comment,
    actor: 'Priya Nair',
    target: 'Umbrella onboarding',
    link: '/deals',
    read: true,
    ageMs: MS_IN_DAY,
  },
  {
    kind: NotificationKind.DealMoved,
    actor: 'Daniel Reyes',
    target: 'Stark Industries pilot',
    link: '/deals',
    read: true,
    ageMs: MS_IN_DAY + 4 * MS_IN_HOUR,
  },
  {
    kind: NotificationKind.ImportDone,
    actor: null,
    target: 'trade-show-leads.csv',
    link: '/contacts',
    read: true,
    ageMs: 2 * MS_IN_DAY,
  },
  {
    kind: NotificationKind.Mention,
    actor: 'Daniel Reyes',
    target: 'Hooli contract notes',
    link: '/companies',
    read: true,
    ageMs: 3 * MS_IN_DAY,
  },
  {
    kind: NotificationKind.DealWon,
    actor: 'Tom Becker',
    target: 'Wayne Enterprises renewal',
    link: '/deals',
    read: true,
    ageMs: 4 * MS_IN_DAY,
  },
  {
    kind: NotificationKind.ContactAssigned,
    actor: 'Daniel Reyes',
    target: 'Hugo Martins',
    link: '/contacts',
    read: true,
    ageMs: 6 * MS_IN_DAY,
  },
];

export function createNotificationsFixtures(now: number): UserNotification[] {
  return NOTIFICATION_SEEDS.map(({ ageMs, ...seed }, index) => ({
    ...seed,
    id: `notification-${index + 1}`,
    createdAt: new Date(now - ageMs).toISOString(),
  }));
}
