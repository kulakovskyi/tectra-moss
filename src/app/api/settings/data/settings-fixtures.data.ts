import { addDays, addMonths, startOfDay } from '@tectra-ng/utils/date';
import { AppearanceDensity } from '../dto/appearance-density.enum';
import { AppearanceSettings } from '../dto/appearance-settings.dto';
import { BillingInvoice, BillingOverview } from '../dto/billing.dto';
import { BillingCycle } from '../dto/billing-cycle.enum';
import { BillingInvoiceStatus } from '../dto/billing-invoice-status.enum';
import { BillingPlanKey } from '../dto/billing-plan-key.enum';
import { Integration } from '../dto/integration.dto';
import { IntegrationApp } from '../dto/integration-app.enum';
import { IntegrationCategory } from '../dto/integration-category.enum';
import { NotificationPreferences } from '../dto/notification-preferences.dto';
import { NotificationEvent } from '../dto/notification-event.enum';
import { PaymentCardBrand } from '../dto/payment-card-brand.enum';
import { WorkspaceDateFormat } from '../dto/workspace-date-format.enum';
import { WorkspaceSettings } from '../dto/workspace-settings.dto';

export function createWorkspaceFixture(today: Date): WorkspaceSettings {
  return {
    name: 'Fernway Studio',
    logo: '/moss-logo.svg',
    brandColor: '#006479',
    legalName: 'Fernway Studio LLC',
    website: 'https://fernway.example.com',
    supportEmail: 'support@fernway.example.com',
    timeZone: 'Europe/Kyiv',
    currency: 'USD',
    dateFormat: WorkspaceDateFormat.DayFirst,
    updatedAt: addDays(today, -12).toISOString(),
  };
}

export function createAppearanceFixture(): AppearanceSettings {
  return { density: AppearanceDensity.Comfortable };
}

export function createNotificationsFixture(today: Date): NotificationPreferences {
  return {
    rules: [
      { event: NotificationEvent.DealWon, email: true, inApp: true, push: true },
      { event: NotificationEvent.Mention, email: false, inApp: true, push: true },
      { event: NotificationEvent.TaskDue, email: true, inApp: true, push: false },
      { event: NotificationEvent.InvoicePaid, email: true, inApp: false, push: false },
      { event: NotificationEvent.ImportDone, email: false, inApp: true, push: false },
      { event: NotificationEvent.WeeklyDigest, email: true, inApp: false, push: false },
    ],
    updatedAt: addDays(today, -30).toISOString(),
  };
}

export function createIntegrationsFixture(today: Date): Integration[] {
  const connected = (id: string, days: number, by: string) => ({
    connected: true,
    connectedAt: addDays(today, -days).toISOString(),
    connectedBy: by,
    id,
  });
  const idle = (id: string) => ({ connected: false, connectedAt: null, connectedBy: null, id });
  return [
    {
      ...connected('int-google', 214, 'Olivia Hart'),
      app: IntegrationApp.Google,
      category: IntegrationCategory.Productivity,
    },
    {
      ...connected('int-github', 96, 'Daniel Reyes'),
      app: IntegrationApp.Github,
      category: IntegrationCategory.Developer,
    },
    {
      ...connected('int-telegram', 41, 'Priya Nair'),
      app: IntegrationApp.Telegram,
      category: IntegrationCategory.Messaging,
    },
    {
      ...connected('int-paypal', 158, 'Olivia Hart'),
      app: IntegrationApp.Paypal,
      category: IntegrationCategory.Payments,
    },
    { ...idle('int-apple'), app: IntegrationApp.Apple, category: IntegrationCategory.Productivity },
    {
      ...idle('int-discord'),
      app: IntegrationApp.Discord,
      category: IntegrationCategory.Messaging,
    },
    {
      ...idle('int-whatsapp'),
      app: IntegrationApp.Whatsapp,
      category: IntegrationCategory.Messaging,
    },
    {
      ...connected('int-facebook', 19, 'Tom Becker'),
      app: IntegrationApp.Facebook,
      category: IntegrationCategory.Marketing,
    },
    {
      ...idle('int-instagram'),
      app: IntegrationApp.Instagram,
      category: IntegrationCategory.Marketing,
    },
    { ...idle('int-x'), app: IntegrationApp.X, category: IntegrationCategory.Marketing },
    {
      ...idle('int-youtube'),
      app: IntegrationApp.Youtube,
      category: IntegrationCategory.Marketing,
    },
    {
      ...idle('int-pinterest'),
      app: IntegrationApp.Pinterest,
      category: IntegrationCategory.Marketing,
    },
  ];
}

export function createBillingFixture(today: Date): BillingOverview {
  return {
    plan: BillingPlanKey.Growth,
    cycle: BillingCycle.Monthly,
    renewsAt: addMonths(startOfDay(today), 1).toISOString(),
    currency: 'USD',
    plans: [
      {
        key: BillingPlanKey.Starter,
        priceMonthly: 49,
        priceYearly: 490,
        seats: 3,
        contacts: 2500,
        storageGb: 10,
        apiCalls: 25000,
      },
      {
        key: BillingPlanKey.Growth,
        priceMonthly: 149,
        priceYearly: 1490,
        seats: 15,
        contacts: 25000,
        storageGb: 100,
        apiCalls: 250000,
      },
      {
        key: BillingPlanKey.Scale,
        priceMonthly: 399,
        priceYearly: 3990,
        seats: 50,
        contacts: 150000,
        storageGb: 500,
        apiCalls: 1000000,
      },
    ],
    usage: {
      seats: { used: 12, limit: 15 },
      contacts: { used: 18420, limit: 25000 },
      storageGb: { used: 37, limit: 100 },
      apiCalls: { used: 214000, limit: 250000 },
    },
    paymentMethod: {
      brand: PaymentCardBrand.Visa,
      last4: '4242',
      expMonth: 8,
      expYear: today.getFullYear() + 2,
      holder: 'Olivia Hart',
    },
  };
}

export function createInvoicesFixture(today: Date): BillingInvoice[] {
  const first = startOfDay(new Date(today.getFullYear(), today.getMonth(), 1));
  return Array.from({ length: 18 }, (_, index) => {
    const issuedAt = addMonths(first, -index);
    const plan = index < 7 ? BillingPlanKey.Growth : BillingPlanKey.Starter;
    const amount = plan === BillingPlanKey.Growth ? 149 : 49;
    const status =
      index === 0
        ? BillingInvoiceStatus.Open
        : index === 9
          ? BillingInvoiceStatus.Refunded
          : BillingInvoiceStatus.Paid;
    return {
      id: `bill-${index + 1}`,
      number: `FS-${issuedAt.getFullYear()}-${String(issuedAt.getMonth() + 1).padStart(2, '0')}`,
      issuedAt: issuedAt.toISOString(),
      plan,
      amount,
      currency: 'USD',
      status,
    };
  });
}
