import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TX_BRAND_TITLES } from '@tectra-ng/brand-icons';
import { TxButton } from '@tectra-ng/ui/button';
import { TxConfirmService } from '@tectra-ng/ui/confirm';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { firstValueFrom } from 'rxjs';
import { Integration } from '@moss-api/settings';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import { provideSettingsIntegrationsScope } from '../../providers/transloco.provider';
import { SettingsIntegrationsService } from '../../services/settings-integrations.service';
import { IntegrationCardComponent } from '../integration-card/integration-card.component';
import { IntegrationsFiltersComponent } from '../integrations-filters/integrations-filters.component';
import { IntegrationsSkeletonComponent } from '../integrations-skeleton/integrations-skeleton.component';

@Component({
  selector: 'moss-settings-integrations',
  imports: [
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxButton,
    TxMessage,
    TxMessageActions,
    ErrorMessagePipe,
    IntegrationCardComponent,
    IntegrationsFiltersComponent,
    IntegrationsSkeletonComponent,
  ],
  providers: [provideSettingsIntegrationsScope(), SettingsIntegrationsService],
  templateUrl: './settings-integrations.component.html',
  styleUrl: './settings-integrations.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsIntegrationsComponent {
  private settingsIntegrationsService = inject(SettingsIntegrationsService);
  private txConfirmService = inject(TxConfirmService);
  private translocoService = inject(TranslocoService);
  private destroyRef = inject(DestroyRef);

  protected readonly integrations = this.settingsIntegrationsService.integrations;
  protected readonly visibleIntegrations = this.settingsIntegrationsService.visibleIntegrations;
  protected readonly connectedCount = this.settingsIntegrationsService.connectedCount;
  protected readonly totalCount = this.settingsIntegrationsService.totalCount;
  protected readonly busyId = this.settingsIntegrationsService.busyId;

  reloadIntegrations(): void {
    this.settingsIntegrationsService.reloadIntegrations();
  }

  resetFilters(): void {
    this.settingsIntegrationsService.resetFilters();
  }

  changeConnection(integration: Integration, connected: boolean): void {
    if (connected) {
      this.settingsIntegrationsService
        .connectIntegration(integration)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe();
      return;
    }
    void this.confirmDisconnect(integration);
  }

  private async confirmDisconnect(integration: Integration): Promise<void> {
    const key = `${MossTranslationScope.SettingsIntegrations}.confirmDisconnect`;
    const app = TX_BRAND_TITLES[integration.app];
    const accepted = await this.txConfirmService.dialog({
      title: this.translocoService.translate(`${key}.title`, { app }),
      message: this.translocoService.translate(`${key}.message`, { app }),
      severity: 'danger',
      icon: 'link',
      acceptIcon: 'times',
      acceptLabel: this.translocoService.translate(`${key}.accept`),
      rejectLabel: this.translocoService.translate(`${key}.reject`),
      accept: () =>
        firstValueFrom(this.settingsIntegrationsService.disconnectIntegration(integration)),
    });
    if (!accepted) {
      this.settingsIntegrationsService.revertIntegration(integration.id);
    }
  }
}
