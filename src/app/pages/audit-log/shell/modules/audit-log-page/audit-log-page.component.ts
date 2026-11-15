import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxIcon } from '@tectra-ng/icons';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxButton } from '@tectra-ng/ui/button';
import { TxExport, TxExportField } from '@tectra-ng/ui/export';
import { TxHighlightText } from '@tectra-ng/ui/highlight-text';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import {
  TxTable,
  TxTableCell,
  TxTableColumn,
  TxTableEmpty,
  TxTableExpansion,
  TxTableLazyLoadEvent,
} from '@tectra-ng/ui/table';
import { TxTag } from '@tectra-ng/ui/tag';
import { TX_DATE_STYLES, TxDatePipe } from '@tectra-ng/utils/date';
import { TxNumberPipe } from '@tectra-ng/utils/number';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { AuditEntry } from '@moss-api/audit-log';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import {
  AUDIT_ACTION_SEVERITY,
  AUDIT_ENTITY_ICONS,
  AUDIT_EXPORT_COLUMNS,
  AUDIT_EXPORT_FORMATS,
  AUDIT_LOG_COLUMNS,
  AUDIT_LOG_PAGE_SIZES,
} from '../../data/audit-log.data';
import { AUDIT_LOG_SCOPE } from '../../data/audit-log-scope.data';
import { provideAuditLogPageScope } from '../../providers/transloco.provider';
import { AuditLogService } from '../../services/audit-log.service';
import { AuditChangeTreeComponent } from '../audit-change-tree/audit-change-tree.component';
import { AuditLogFiltersComponent } from '../audit-log-filters/audit-log-filters.component';
import { AuditLogSkeletonComponent } from '../audit-log-skeleton/audit-log-skeleton.component';

@Component({
  selector: 'moss-audit-log-page',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxIcon,
    TxAvatar,
    TxButton,
    TxExport,
    TxHighlightText,
    TxMessage,
    TxMessageActions,
    TxTable,
    TxTableCell,
    TxTableEmpty,
    TxTableExpansion,
    TxTag,
    TxDatePipe,
    TxNumberPipe,
    TxPluralFormPipe,
    TxRelativeTimePipe,
    ErrorMessagePipe,
    AuditChangeTreeComponent,
    AuditLogFiltersComponent,
    AuditLogSkeletonComponent,
  ],
  providers: [provideAuditLogPageScope(), AuditLogService],
  templateUrl: './audit-log-page.component.html',
  styleUrl: './audit-log-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuditLogPageComponent {
  private auditLogService = inject(AuditLogService);
  private columnHeaders = translateObjectSignal('columns', {}, AUDIT_LOG_SCOPE);
  private exportTitles = translateObjectSignal('exportFields', {}, AUDIT_LOG_SCOPE);
  private actionLabels = translateObjectSignal('auditActions', {}, AUDIT_LOG_SCOPE);
  private entityLabels = translateObjectSignal('entities', {}, AUDIT_LOG_SCOPE);

  protected readonly TX_DATE_STYLES = TX_DATE_STYLES;
  protected readonly actionSeverity = AUDIT_ACTION_SEVERITY;
  protected readonly entityIcons = AUDIT_ENTITY_ICONS;
  protected readonly pageSizes = AUDIT_LOG_PAGE_SIZES;
  protected readonly exportFormats = AUDIT_EXPORT_FORMATS;
  protected readonly entries = this.auditLogService.entries;
  protected readonly entriesPage = this.auditLogService.entriesPage;
  protected readonly filters = this.auditLogService.filters;
  protected readonly first = this.auditLogService.first;
  protected readonly total = this.auditLogService.total;
  protected readonly rows = computed(() => this.entriesPage()?.items ?? []);
  protected readonly hasChanges = (entry: AuditEntry) => entry.changes.length > 0;
  protected readonly exportAll = () => this.auditLogService.exportAuditEntries();

  protected readonly columns = computed<TxTableColumn[]>(() => {
    const headers = this.columnHeaders();
    return AUDIT_LOG_COLUMNS.map((column) => ({
      ...column,
      header: headers?.[column.field] ?? '',
    }));
  });
  protected readonly exportFields = computed<TxExportField<AuditEntry>[]>(() => {
    const titles = this.exportTitles();
    const actions = this.actionLabels();
    const entities = this.entityLabels();
    return AUDIT_EXPORT_COLUMNS.map((column) => ({
      field: column.field,
      title: titles?.[column.key] ?? '',
      type: column.type,
      aggregator: (value: unknown, entry: AuditEntry) => {
        switch (column.key) {
          case 'action':
            return actions?.[entry.action] ?? entry.action;
          case 'entity':
            return entities?.[entry.entity] ?? entry.entity;
          case 'changes':
            return entry.changes.length;
          case 'createdAt':
            return new Date(entry.createdAt);
          default:
            return value;
        }
      },
    }));
  });

  changePage(event: TxTableLazyLoadEvent): void {
    this.auditLogService.changePage(event);
  }

  resetFilters(): void {
    this.auditLogService.resetFilters();
  }

  reloadEntries(): void {
    this.auditLogService.reloadEntries();
  }
}
