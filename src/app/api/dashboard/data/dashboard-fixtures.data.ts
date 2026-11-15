import { MS_IN_HOUR, MS_IN_MINUTE } from '@tectra-ng/utils/date';
import { CONTACTS_FIXTURE_NOW, ContactDealStage } from '@moss-api/contacts';
import { Dashboard } from '../dto/dashboard.dto';
import { DashboardActivityKind } from '../dto/dashboard-activity-kind.enum';
import { DashboardKpiKey } from '../dto/dashboard-kpi-key.enum';

const REVENUE = [
  38200, 41500, 39800, 45200, 48900, 47100, 52600, 55400, 53800, 59700, 63200, 66800,
];

const TARGET = [40000, 41000, 42000, 44000, 46000, 48000, 50000, 52000, 54000, 56000, 58000, 60000];

export function createDashboardFixtures(): Dashboard {
  const now = CONTACTS_FIXTURE_NOW;
  const ago = (ms: number) => new Date(now - ms).toISOString();
  return {
    currency: 'USD',
    kpis: [
      {
        key: DashboardKpiKey.Revenue,
        value: 66800,
        change: 5.7,
        trend: [41, 43, 42, 45, 47, 46, 49, 52, 51, 55, 58, 57, 61, 64],
      },
      {
        key: DashboardKpiKey.NewDeals,
        value: 48,
        change: 12.4,
        trend: [2, 3, 3, 4, 3, 5, 4, 4, 5, 6, 5, 6, 7, 6],
      },
      {
        key: DashboardKpiKey.WinRate,
        value: 0.34,
        change: -2.1,
        trend: [38, 37, 37, 36, 36, 35, 36, 35, 34, 35, 34, 34, 33, 34],
      },
      {
        key: DashboardKpiKey.NewContacts,
        value: 126,
        change: 8.9,
        trend: [6, 7, 9, 8, 8, 10, 9, 11, 10, 9, 12, 11, 12, 13],
      },
    ],
    revenue: REVENUE.map((revenue, index) => ({
      month: new Date(Date.UTC(2025, 11 + index, 1)).toISOString(),
      revenue,
      target: TARGET[index],
    })),
    stages: [
      { stage: ContactDealStage.Qualified, thisQuarter: 34, lastQuarter: 29 },
      { stage: ContactDealStage.Proposal, thisQuarter: 22, lastQuarter: 24 },
      { stage: ContactDealStage.Negotiation, thisQuarter: 15, lastQuarter: 11 },
      { stage: ContactDealStage.Won, thisQuarter: 12, lastQuarter: 9 },
      { stage: ContactDealStage.Lost, thisQuarter: 7, lastQuarter: 10 },
    ],
    sellers: [
      { id: 'user-2', name: 'Daniel Reyes', revenue: 184200 },
      { id: 'user-1', name: 'Olivia Hart', revenue: 161900 },
      { id: 'user-3', name: 'Priya Nair', revenue: 142300 },
      { id: 'user-4', name: 'Tom Becker', revenue: 97800 },
    ],
    quota: { achieved: 586200, target: 720000 },
    activity: [
      {
        id: 'activity-1',
        kind: DashboardActivityKind.DealWon,
        actor: 'Daniel Reyes',
        subject: 'Acme Corp expansion',
        at: ago(38 * MS_IN_MINUTE),
      },
      {
        id: 'activity-2',
        kind: DashboardActivityKind.Meeting,
        actor: 'Priya Nair',
        subject: 'Northwind renewal',
        at: ago(2 * MS_IN_HOUR),
      },
      {
        id: 'activity-3',
        kind: DashboardActivityKind.DealMoved,
        actor: 'Olivia Hart',
        subject: 'Globex rollout',
        at: ago(4 * MS_IN_HOUR),
      },
      {
        id: 'activity-4',
        kind: DashboardActivityKind.InvoicePaid,
        actor: 'Initech',
        subject: 'INV-2048',
        at: ago(7 * MS_IN_HOUR),
      },
      {
        id: 'activity-5',
        kind: DashboardActivityKind.ContactAdded,
        actor: 'Tom Becker',
        subject: 'Ella Lindqvist',
        at: ago(26 * MS_IN_HOUR),
      },
    ],
  };
}
