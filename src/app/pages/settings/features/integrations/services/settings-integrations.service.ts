import { Injectable, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { TranslocoService, translateObjectSignal } from '@jsverse/transloco';
import { TX_BRAND_TITLES } from '@tectra-ng/brand-icons';
import { TxToastService } from '@tectra-ng/ui/toast';
import { txFilterState } from '@tectra-ng/utils/filter-state';
import { EMPTY, Observable, catchError, finalize, tap } from 'rxjs';
import { Integration, SettingsApiService } from '@moss-api/settings';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import { INTEGRATIONS_INITIAL_FILTERS } from '../data/settings-integrations.data';
import { SETTINGS_INTEGRATIONS_SCOPE } from '../data/settings-integrations-scope.data';
import { matchesIntegration } from '../functions/matches-integration';
import { IntegrationToast } from '../types/integration-toast.type';
import { IntegrationsFilters } from '../types/integrations-filters.interface';

@Injectable()
export class SettingsIntegrationsService {
  private settingsApiService = inject(SettingsApiService);
  private apiErrorsService = inject(ApiErrorsService);
  private txToastService = inject(TxToastService);
  private translocoService = inject(TranslocoService);

  private appTexts = translateObjectSignal('apps', {}, SETTINGS_INTEGRATIONS_SCOPE);

  readonly filters = txFilterState({
    key: 'moss.settings-integrations.filters',
    initial: INTEGRATIONS_INITIAL_FILTERS,
    url: true,
  });

  readonly integrations = rxResource({
    stream: () => this.settingsApiService.listIntegrations(),
  });

  private readonly loadedIntegrations = computed(() =>
    this.integrations.hasValue() ? this.integrations.value() : [],
  );

  readonly visibleIntegrations = computed(() => {
    const filters = this.filters.value();
    const texts = this.appTexts();
    return this.loadedIntegrations().filter((integration) =>
      matchesIntegration(integration, filters, texts?.[integration.app] ?? ''),
    );
  });
  readonly connectedCount = computed(
    () => this.loadedIntegrations().filter((integration) => integration.connected).length,
  );
  readonly totalCount = computed(() => this.loadedIntegrations().length);
  readonly busyId = signal<string | null>(null);

  updateFilters(patch: Partial<IntegrationsFilters>): void {
    this.filters.patch(patch);
  }

  resetFilters(): void {
    this.filters.reset();
  }

  reloadIntegrations(): void {
    this.integrations.reload();
  }

  connectIntegration(integration: Integration): Observable<Integration> {
    return this.changeConnection(
      integration,
      this.settingsApiService.connectIntegration(integration.id),
      'connected',
    );
  }

  disconnectIntegration(integration: Integration): Observable<Integration> {
    return this.changeConnection(
      integration,
      this.settingsApiService.disconnectIntegration(integration.id),
      'disconnected',
    );
  }

  revertIntegration(id: string): void {
    this.integrations.update((list) =>
      list?.map((integration) => (integration.id === id ? { ...integration } : integration)),
    );
  }

  private changeConnection(
    integration: Integration,
    request: Observable<Integration>,
    toast: IntegrationToast,
  ): Observable<Integration> {
    this.busyId.set(integration.id);
    return request.pipe(
      tap((updated) => {
        this.integrations.update((list) =>
          list?.map((item) => (item.id === updated.id ? updated : item)),
        );
        this.txToastService.success(
          this.translocoService.translate(
            `${MossTranslationScope.SettingsIntegrations}.toasts.${toast}`,
            { app: TX_BRAND_TITLES[integration.app] },
          ),
        );
      }),
      catchError((error: unknown) => {
        this.revertIntegration(integration.id);
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.busyId.set(null)),
    );
  }
}
