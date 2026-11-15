import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { buildHttpParams, retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
import { SettingsApiService } from './settings-api.service';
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

@Injectable({ providedIn: 'root' })
export class SettingsHttpApiService extends SettingsApiService {
  private httpClient = inject(HttpClient);
  private route = 'settings';

  getWorkspace(): Observable<WorkspaceSettings> {
    return this.httpClient.get<WorkspaceSettings>(`${this.route}/workspace`).pipe(retryHttpReads());
  }

  updateWorkspace(draft: WorkspaceSettingsDraft): Observable<WorkspaceSettings> {
    return this.httpClient.put<WorkspaceSettings>(`${this.route}/workspace`, draft);
  }

  getAppearance(): Observable<AppearanceSettings> {
    return this.httpClient
      .get<AppearanceSettings>(`${this.route}/appearance`)
      .pipe(retryHttpReads());
  }

  updateAppearance(draft: AppearanceSettings): Observable<AppearanceSettings> {
    return this.httpClient.put<AppearanceSettings>(`${this.route}/appearance`, draft);
  }

  getNotifications(): Observable<NotificationPreferences> {
    return this.httpClient
      .get<NotificationPreferences>(`${this.route}/notifications`)
      .pipe(retryHttpReads());
  }

  updateNotifications(rules: NotificationRule[]): Observable<NotificationPreferences> {
    return this.httpClient.put<NotificationPreferences>(`${this.route}/notifications`, {
      rules,
    });
  }

  listIntegrations(): Observable<Integration[]> {
    return this.httpClient.get<Integration[]>(`${this.route}/integrations`).pipe(retryHttpReads());
  }

  connectIntegration(id: string): Observable<Integration> {
    return this.httpClient.post<Integration>(`${this.route}/integrations/${id}/connection`, {});
  }

  disconnectIntegration(id: string): Observable<Integration> {
    return this.httpClient.delete<Integration>(`${this.route}/integrations/${id}/connection`);
  }

  getBilling(): Observable<BillingOverview> {
    return this.httpClient.get<BillingOverview>(`${this.route}/billing`).pipe(retryHttpReads());
  }

  changePlan(change: BillingPlanChange): Observable<BillingOverview> {
    return this.httpClient.put<BillingOverview>(`${this.route}/billing/plan`, change);
  }

  listInvoices(query: BillingInvoicesQuery): Observable<ListPage<BillingInvoice>> {
    return this.httpClient
      .get<ListPage<BillingInvoice>>(`${this.route}/billing/invoices`, {
        params: buildHttpParams(query),
      })
      .pipe(retryHttpReads());
  }
}
