import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import {
  TxFilterField,
  TxFiltersPanel,
  TxFiltersReset,
  TxHasFilterValuePipe,
} from '@tectra-ng/blocks/filters-panel';
import { TxButton } from '@tectra-ng/ui/button';
import { TxDatePicker } from '@tectra-ng/ui/datepicker';
import { TxInput } from '@tectra-ng/ui/input';
import { TxLabel } from '@tectra-ng/ui/label';
import { TxMultiselect } from '@tectra-ng/ui/multiselect';
import { TxSelect } from '@tectra-ng/ui/select';
import { TxTooltip } from '@tectra-ng/ui/tooltip';
import { TxDebounceInput } from '@tectra-ng/utils/debounce-input';
import { endOfDay, startOfDay, toDate, toIsoRange } from '@tectra-ng/utils/date';
import { AuditAction } from '@moss-api/audit-log';
import { AUDIT_ACTIONS } from '../../data/audit-log.data';
import { AUDIT_LOG_SCOPE } from '../../data/audit-log-scope.data';
import { AuditLogService } from '../../services/audit-log.service';
import { AuditLogOption } from '../../types/audit-log-option.interface';

@Component({
  selector: 'moss-audit-log-filters',
  imports: [
    FormsModule,
    TranslocoDirective,
    TxFiltersPanel,
    TxFilterField,
    TxFiltersReset,
    TxHasFilterValuePipe,
    TxButton,
    TxDatePicker,
    TxInput,
    TxLabel,
    TxMultiselect,
    TxSelect,
    TxTooltip,
    TxDebounceInput,
  ],
  templateUrl: './audit-log-filters.component.html',
  styleUrl: './audit-log-filters.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuditLogFiltersComponent {
  private auditLogService = inject(AuditLogService);
  private actionLabels = translateObjectSignal('auditActions', {}, AUDIT_LOG_SCOPE);

  protected readonly filters = this.auditLogService.filters;
  protected readonly entries = this.auditLogService.entries;
  protected readonly actorOptions = computed(() =>
    this.auditLogService.actorOptions.hasValue() ? this.auditLogService.actorOptions.value() : [],
  );
  protected readonly actionOptions = computed<AuditLogOption<AuditAction>[]>(() => {
    const labels = this.actionLabels();
    return AUDIT_ACTIONS.map((action) => ({ value: action, label: labels?.[action] ?? '' }));
  });
  protected readonly period = computed(() => {
    const { from, to } = this.filters.value();
    const start = toDate(from);
    return start ? [start, toDate(to)] : null;
  });
  protected readonly hasPeriod = computed(() => !!this.filters.value().from);

  changeSearch(search: string): void {
    this.auditLogService.updateFilters({ search: search.trim() });
  }

  changeActor(actorId: string | null): void {
    this.auditLogService.updateFilters({ actorId });
  }

  changeAction(action: AuditAction[] | null): void {
    this.auditLogService.updateFilters({ action: action ?? [] });
  }

  changePeriod(period: (Date | null)[] | null): void {
    const range = toIsoRange(period);
    if (range) {
      this.auditLogService.updateFilters({
        from: startOfDay(range.start).toISOString(),
        to: endOfDay(range.end).toISOString(),
      });
    } else if (!period?.length) {
      this.auditLogService.updateFilters({ from: null, to: null });
    }
  }

  resetFilters(): void {
    this.auditLogService.resetFilters();
  }
}
