import { ListPage, mockListPage, notFoundError, validationError } from '@moss-api/shared/http';
import { AppearanceSettings } from '../dto/appearance-settings.dto';
import {
  BillingInvoice,
  BillingInvoicesQuery,
  BillingOverview,
  BillingPlanChange,
} from '../dto/billing.dto';
import { Integration } from '../dto/integration.dto';
import { NotificationPreferences, NotificationRule } from '../dto/notification-preferences.dto';
import { WorkspaceSettings, WorkspaceSettingsDraft } from '../dto/workspace-settings.dto';
import {
  createAppearanceFixture,
  createBillingFixture,
  createIntegrationsFixture,
  createInvoicesFixture,
  createNotificationsFixture,
  createWorkspaceFixture,
} from './settings-fixtures.data';

export class SettingsMockStore {
  private readonly today = new Date();
  private workspace = createWorkspaceFixture(this.today);
  private appearance = createAppearanceFixture();
  private notifications = createNotificationsFixture(this.today);
  private integrations = createIntegrationsFixture(this.today);
  private billing = createBillingFixture(this.today);
  private readonly invoices = createInvoicesFixture(this.today);

  getWorkspace(): WorkspaceSettings {
    return this.workspace;
  }

  updateWorkspace(draft: WorkspaceSettingsDraft, now: string): WorkspaceSettings {
    if (draft.name.trim().length < 2) {
      throw validationError({ name: 'tooShort' });
    }
    this.workspace = { ...draft, name: draft.name.trim(), updatedAt: now };
    return this.workspace;
  }

  getAppearance(): AppearanceSettings {
    return this.appearance;
  }

  updateAppearance(draft: AppearanceSettings): AppearanceSettings {
    this.appearance = { ...draft };
    return this.appearance;
  }

  getNotifications(
    visible: (rows: readonly NotificationRule[]) => readonly NotificationRule[],
  ): NotificationPreferences {
    return { ...this.notifications, rules: [...visible(this.notifications.rules)] };
  }

  updateNotifications(rules: NotificationRule[], now: string): NotificationPreferences {
    this.notifications = {
      rules: this.notifications.rules.map(
        (rule) => rules.find((item) => item.event === rule.event) ?? rule,
      ),
      updatedAt: now,
    };
    return this.notifications;
  }

  listIntegrations(
    visible: (rows: readonly Integration[]) => readonly Integration[],
  ): Integration[] {
    return [...visible(this.integrations)];
  }

  connectIntegration(id: string, now: string, by: string): Integration {
    return this.patchIntegration(id, { connected: true, connectedAt: now, connectedBy: by });
  }

  disconnectIntegration(id: string): Integration {
    return this.patchIntegration(id, { connected: false, connectedAt: null, connectedBy: null });
  }

  getBilling(): BillingOverview {
    return this.billing;
  }

  changePlan(change: BillingPlanChange): BillingOverview {
    const plan = this.billing.plans.find((item) => item.key === change.plan);
    if (!plan) {
      throw validationError({ plan: 'unknown' });
    }
    this.billing = {
      ...this.billing,
      plan: change.plan,
      cycle: change.cycle,
      usage: {
        seats: { ...this.billing.usage.seats, limit: plan.seats },
        contacts: { ...this.billing.usage.contacts, limit: plan.contacts },
        storageGb: { ...this.billing.usage.storageGb, limit: plan.storageGb },
        apiCalls: { ...this.billing.usage.apiCalls, limit: plan.apiCalls },
      },
    };
    return this.billing;
  }

  listInvoices(
    query: BillingInvoicesQuery,
    visible: (rows: readonly BillingInvoice[]) => readonly BillingInvoice[],
  ): ListPage<BillingInvoice> {
    return mockListPage(visible(this.invoices), query, { searchIn: ['number'] });
  }

  private patchIntegration(id: string, patch: Partial<Integration>): Integration {
    const current = this.integrations.find((item) => item.id === id);
    if (!current) {
      throw notFoundError();
    }
    const next = { ...current, ...patch };
    this.integrations = this.integrations.map((item) => (item.id === id ? next : item));
    return next;
  }
}

export function createSettingsMockStore(): SettingsMockStore {
  return new SettingsMockStore();
}
