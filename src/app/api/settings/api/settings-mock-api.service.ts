import { Injectable, inject } from '@angular/core';
import { Observable, defer, map, shareReplay, switchMap } from 'rxjs';
import { AuthApiService } from '@moss-api/auth';
import { ListPage, MockBackendService } from '@moss-api/shared/http';
import { SettingsApiService } from './settings-api.service';
import type { SettingsMockStore } from '../data/settings-mock-store.data';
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
export class SettingsMockApiService extends SettingsApiService {
  private mockBackendService = inject(MockBackendService);
  private authApiService = inject(AuthApiService);
  private readonly store = defer(() => import('../data/settings-mock-store.data')).pipe(
    map((data) => data.createSettingsMockStore()),
    shareReplay(1),
  );

  getWorkspace(): Observable<WorkspaceSettings> {
    return this.answer((store) => store.getWorkspace());
  }

  updateWorkspace(draft: WorkspaceSettingsDraft): Observable<WorkspaceSettings> {
    return this.answer((store) => store.updateWorkspace(draft, this.mockBackendService.now()));
  }

  getAppearance(): Observable<AppearanceSettings> {
    return this.answer((store) => store.getAppearance());
  }

  updateAppearance(draft: AppearanceSettings): Observable<AppearanceSettings> {
    return this.answer((store) => store.updateAppearance(draft));
  }

  getNotifications(): Observable<NotificationPreferences> {
    return this.answer((store) =>
      store.getNotifications((rows) => this.mockBackendService.visibleRows(rows)),
    );
  }

  updateNotifications(rules: NotificationRule[]): Observable<NotificationPreferences> {
    return this.answer((store) => store.updateNotifications(rules, this.mockBackendService.now()));
  }

  listIntegrations(): Observable<Integration[]> {
    return this.answer((store) =>
      store.listIntegrations((rows) => this.mockBackendService.visibleRows(rows)),
    );
  }

  connectIntegration(id: string): Observable<Integration> {
    return this.authApiService
      .getCurrentUser()
      .pipe(
        switchMap((user) =>
          this.answer((store) =>
            store.connectIntegration(id, this.mockBackendService.now(), user.name),
          ),
        ),
      );
  }

  disconnectIntegration(id: string): Observable<Integration> {
    return this.answer((store) => store.disconnectIntegration(id));
  }

  getBilling(): Observable<BillingOverview> {
    return this.answer((store) => store.getBilling());
  }

  changePlan(change: BillingPlanChange): Observable<BillingOverview> {
    return this.answer((store) => store.changePlan(change));
  }

  listInvoices(query: BillingInvoicesQuery): Observable<ListPage<BillingInvoice>> {
    return this.answer((store) =>
      store.listInvoices(query, (rows) => this.mockBackendService.visibleRows(rows)),
    );
  }

  private answer<T>(read: (store: SettingsMockStore) => T): Observable<T> {
    return this.store.pipe(
      switchMap((store) => this.mockBackendService.respond(() => read(store))),
    );
  }
}
