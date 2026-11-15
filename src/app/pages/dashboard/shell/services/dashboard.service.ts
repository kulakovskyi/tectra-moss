import { Injectable, computed, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { DashboardApiService } from '@moss-api/dashboard';

@Injectable()
export class DashboardService {
  private dashboardApiService = inject(DashboardApiService);

  readonly dashboard = rxResource({
    stream: () => this.dashboardApiService.getDashboard(),
  });

  readonly isEmpty = computed(
    () => this.dashboard.hasValue() && !this.dashboard.value().kpis.length,
  );

  reloadDashboard(): void {
    this.dashboard.reload();
  }
}
