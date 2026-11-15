import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Injector,
  computed,
  inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  TranslocoDirective,
  TranslocoService,
  translateObjectSignal,
  translateSignal,
} from '@jsverse/transloco';
import { TxConsoleLayout, TxConsoleRailItem } from '@tectra-ng/blocks/console-layout';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxConfirmService } from '@tectra-ng/ui/confirm';
import { TxDialogService } from '@tectra-ng/ui/dialog';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxTabItem, TxTabValue, TxTabs } from '@tectra-ng/ui/tabs';
import { TxNumberPipe } from '@tectra-ng/utils/number';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { firstValueFrom } from 'rxjs';
import { ApiKey } from '@moss-api/api-keys';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import {
  DEVELOPERS_API_BASE_URL,
  DEVELOPERS_CONSOLE_TOKENS,
  DEVELOPERS_SECTIONS,
  REQUEST_STATUS_FILTERS,
} from '../../data/developers.data';
import { DEVELOPERS_SCOPE } from '../../data/developers-scope.data';
import { ApiKeyDialogComponent } from '../../modals/api-key-dialog/api-key-dialog.component';
import { provideDevelopersPageScope } from '../../providers/transloco.provider';
import { DevelopersService } from '../../services/developers.service';
import { DevelopersSection } from '../../types/developers-section.enum';
import { ApiKeysTableComponent } from '../api-keys-table/api-keys-table.component';
import { ApiQuickstartComponent } from '../api-quickstart/api-quickstart.component';
import { ApiRequestLogSkeletonComponent } from '../api-request-log-skeleton/api-request-log-skeleton.component';
import { ApiRequestLogComponent } from '../api-request-log/api-request-log.component';
import { DevelopersSkeletonComponent } from '../developers-skeleton/developers-skeleton.component';
import { SigningSecretComponent } from '../signing-secret/signing-secret.component';

@Component({
  selector: 'moss-developers-page',
  imports: [
    TranslocoDirective,
    TxConsoleLayout,
    TxEmptyState,
    TxPageHeader,
    TxButton,
    TxMessage,
    TxMessageActions,
    TxSkeleton,
    TxTabs,
    TxNumberPipe,
    TxPluralFormPipe,
    ErrorMessagePipe,
    ApiKeysTableComponent,
    ApiQuickstartComponent,
    ApiRequestLogComponent,
    ApiRequestLogSkeletonComponent,
    DevelopersSkeletonComponent,
    SigningSecretComponent,
  ],
  providers: [provideDevelopersPageScope(), DevelopersService],
  templateUrl: './developers-page.component.html',
  styleUrl: './developers-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DevelopersPageComponent {
  private developersService = inject(DevelopersService);
  private txDialogService = inject(TxDialogService);
  private txConfirmService = inject(TxConfirmService);
  private translocoService = inject(TranslocoService);
  private injector = inject(Injector);
  private destroyRef = inject(DestroyRef);
  private sectionLabels = translateObjectSignal('sections', {}, DEVELOPERS_SCOPE);
  private statusLabels = translateObjectSignal('requests.status', {}, DEVELOPERS_SCOPE);
  private environmentLabel = translateSignal('console.environment', {}, DEVELOPERS_SCOPE);

  protected readonly DevelopersSection = DevelopersSection;
  protected readonly baseUrl = DEVELOPERS_API_BASE_URL;
  protected readonly consoleTokens = DEVELOPERS_CONSOLE_TOKENS;
  protected readonly section = this.developersService.section;
  protected readonly status = this.developersService.status;
  protected readonly apiKeys = this.developersService.apiKeys;
  protected readonly requests = this.developersService.requests;
  protected readonly requestRows = this.developersService.requestRows;
  protected readonly webhookSigning = this.developersService.webhookSigning;
  protected readonly revokingId = this.developersService.revokingId;
  protected readonly isRotating = this.developersService.isRotating;
  protected readonly fieldErrors = this.developersService.fieldErrors;

  protected readonly railItems = computed<TxConsoleRailItem[]>(() => {
    const labels = this.sectionLabels();
    const current = this.section();
    return DEVELOPERS_SECTIONS.map((item) => ({
      label: labels?.[item.section] ?? '',
      icon: item.icon,
      active: item.section === current,
      command: () => this.developersService.changeSection(item.section),
    }));
  });
  protected readonly crumbs = computed(() => [
    this.environmentLabel(),
    this.sectionLabels()?.[this.section()] ?? '',
  ]);
  protected readonly statusTabs = computed<TxTabItem[]>(() => {
    const labels = this.statusLabels();
    return REQUEST_STATUS_FILTERS.map((status) => ({
      value: status,
      label: labels?.[status] ?? '',
    }));
  });
  protected readonly keyPrefix = computed(() =>
    this.apiKeys.hasValue() ? (this.apiKeys.value()[0]?.prefix ?? null) : null,
  );
  protected readonly requestCount = computed(() => this.requestRows()?.length ?? 0);

  openCreateDialog(): void {
    this.txDialogService.open(ApiKeyDialogComponent, { size: 'medium', injector: this.injector });
  }

  confirmRevoke(key: ApiKey): void {
    const prefix = `${MossTranslationScope.DevelopersPage}.confirmRevoke`;
    void this.txConfirmService.dialog({
      title: this.translocoService.translate(`${prefix}.title`, { name: key.name }),
      message: this.translocoService.translate(`${prefix}.message`),
      severity: 'danger',
      icon: 'trash',
      acceptLabel: this.translocoService.translate(`${prefix}.accept`),
      rejectLabel: this.translocoService.translate(`${prefix}.reject`),
      accept: () =>
        firstValueFrom(
          this.developersService.revokeApiKey(key.id).pipe(takeUntilDestroyed(this.destroyRef)),
        ),
    });
  }

  changeStatus(value: TxTabValue | undefined): void {
    const status = REQUEST_STATUS_FILTERS.find((item) => item === value);
    if (status) {
      this.developersService.changeStatus(status);
    }
  }

  showAllRequests(): void {
    this.developersService.changeStatus('all');
  }

  rotateSecret(secret: string): void {
    this.developersService
      .rotateWebhookSecret(secret)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe();
  }

  reloadApiKeys(): void {
    this.apiKeys.reload();
  }

  reloadRequests(): void {
    this.requests.reload();
  }

  reloadWebhookSigning(): void {
    this.webhookSigning.reload();
  }
}
