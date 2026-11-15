import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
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

export abstract class SettingsApiService {
  abstract getWorkspace(): Observable<WorkspaceSettings>;
  abstract updateWorkspace(draft: WorkspaceSettingsDraft): Observable<WorkspaceSettings>;
  abstract getAppearance(): Observable<AppearanceSettings>;
  abstract updateAppearance(draft: AppearanceSettings): Observable<AppearanceSettings>;
  abstract getNotifications(): Observable<NotificationPreferences>;
  abstract updateNotifications(rules: NotificationRule[]): Observable<NotificationPreferences>;
  abstract listIntegrations(): Observable<Integration[]>;
  abstract connectIntegration(id: string): Observable<Integration>;
  abstract disconnectIntegration(id: string): Observable<Integration>;
  abstract getBilling(): Observable<BillingOverview>;
  abstract changePlan(change: BillingPlanChange): Observable<BillingOverview>;
  abstract listInvoices(query: BillingInvoicesQuery): Observable<ListPage<BillingInvoice>>;
}
