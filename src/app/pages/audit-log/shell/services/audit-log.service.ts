import { Injectable, computed, inject, linkedSignal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { pageToFirst } from '@tectra-ng/ui/paginator';
import { TxTableLazyLoadEvent } from '@tectra-ng/ui/table';
import { txFilterState } from '@tectra-ng/utils/filter-state';
import { firstValueFrom, map } from 'rxjs';
import { AuditEntry, AuditLogApiService } from '@moss-api/audit-log';
import { ListPage, toListQuery } from '@moss-api/shared/http';
import { AUDIT_LOG_INITIAL_FILTERS } from '../data/audit-log.data';
import { AuditLogFiltersPatch } from '../types/audit-log-filters-patch.type';
import { AuditLogOption } from '../types/audit-log-option.interface';

@Injectable()
export class AuditLogService {
  private auditLogApiService = inject(AuditLogApiService);

  readonly filters = txFilterState({
    key: 'moss.auditLog.filters',
    initial: AUDIT_LOG_INITIAL_FILTERS,
    url: true,
  });

  readonly entries = rxResource({
    params: () => this.filters.value(),
    stream: ({ params }) => this.auditLogApiService.listAuditEntries(params),
  });

  private readonly lastPage = linkedSignal<
    ListPage<AuditEntry> | undefined,
    ListPage<AuditEntry> | undefined
  >({
    source: () => (this.entries.hasValue() ? this.entries.value() : undefined),
    computation: (next, previous) => next ?? previous?.value,
  });

  readonly actorOptions = rxResource({
    stream: () =>
      this.auditLogApiService
        .listAuditActors()
        .pipe(
          map((actors): AuditLogOption<string>[] =>
            actors.map((actor) => ({ value: actor.id, label: actor.name })),
          ),
        ),
  });

  readonly entriesPage = computed(() => this.lastPage());
  readonly total = computed(() => this.lastPage()?.total ?? 0);
  readonly first = computed(() =>
    pageToFirst(this.filters.value().page - 1, this.filters.value().limit),
  );

  updateFilters(patch: AuditLogFiltersPatch): void {
    this.filters.patch({ ...patch, page: 1 });
  }

  changePage(event: TxTableLazyLoadEvent): void {
    this.filters.patch(toListQuery(event));
  }

  resetFilters(): void {
    this.filters.reset();
  }

  reloadEntries(): void {
    this.entries.reload();
  }

  exportAuditEntries(): Promise<AuditEntry[]> {
    return firstValueFrom(this.auditLogApiService.exportAuditEntries(this.filters.value()));
  }
}
