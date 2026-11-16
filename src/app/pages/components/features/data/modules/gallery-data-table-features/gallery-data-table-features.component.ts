import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import {
  TxTable,
  TxTableCell,
  TxTableCellEditEvent,
  TxTableColumn,
  TxTableExpansion,
  TxTableGroupFooter,
  TxTableGroupHeader,
} from '@tectra-ng/ui/table';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { GALLERY_DATA_SCOPE } from '../../data/gallery-data-scope.data';
import {
  GALLERY_DEAL_STAGE_TONES,
  GALLERY_DEALS,
  GALLERY_EDIT_COLUMNS,
  GALLERY_EDIT_ROW_COUNT,
  GALLERY_EXPANSION_COLUMNS,
  GALLERY_TASK_COLUMNS,
  GALLERY_TASK_SPAN_COLUMNS,
  GALLERY_TASKS,
} from '../../data/gallery-data-table.data';
import { GalleryDealStage } from '../../types/gallery-deal-stage.enum';
import { GalleryDeal } from '../../types/gallery-deal.interface';

@Component({
  selector: 'moss-gallery-data-table-features',
  imports: [
    TranslocoDirective,
    TxAmount,
    TxAvatar,
    TxPill,
    TxProgressBar,
    TxTable,
    TxTableCell,
    TxTableExpansion,
    TxTableGroupFooter,
    TxTableGroupHeader,
    TxDatePipe,
    GallerySectionComponent,
  ],
  templateUrl: './gallery-data-table-features.component.html',
  styleUrl: './gallery-data-table-features.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryDataTableFeaturesComponent {
  private columnHeaders = translateObjectSignal('columns', {}, GALLERY_DATA_SCOPE);
  private stageLabels = translateObjectSignal('stages', {}, GALLERY_DATA_SCOPE);

  protected readonly stageTones = GALLERY_DEAL_STAGE_TONES;
  protected readonly tasks = GALLERY_TASKS;
  protected readonly expansionDeals = GALLERY_DEALS.slice(0, 5);
  protected readonly expandedKeys = signal<unknown[]>([GALLERY_DEALS[0].id]);
  protected readonly editDeals = signal<GalleryDeal[]>(
    GALLERY_DEALS.slice(0, GALLERY_EDIT_ROW_COUNT).map((deal) => ({ ...deal })),
  );
  protected readonly lastEdit = signal<TxTableCellEditEvent<GalleryDeal> | null>(null);
  protected readonly groupHours = computed(() =>
    GALLERY_TASKS.reduce<Record<string, number>>(
      (hours, task) => ({ ...hours, [task.owner]: (hours[task.owner] ?? 0) + task.hours }),
      {},
    ),
  );
  protected readonly editTotal = computed(() =>
    this.editDeals().reduce((sum, deal) => sum + deal.amount, 0),
  );
  protected readonly taskColumns = computed(() => this.withHeaders(GALLERY_TASK_COLUMNS));
  protected readonly taskSpanColumns = computed(() => this.withHeaders(GALLERY_TASK_SPAN_COLUMNS));
  protected readonly expansionColumns = computed(() => this.withHeaders(GALLERY_EXPANSION_COLUMNS));
  protected readonly editColumns = computed<TxTableColumn[]>(() => {
    const stages = this.stageLabels();
    return this.withHeaders(GALLERY_EDIT_COLUMNS).map((column) =>
      column.field === 'stage'
        ? {
            ...column,
            editOptions: Object.values(GalleryDealStage).map((stage) => ({
              label: stages?.[stage] ?? '',
              value: stage,
            })),
          }
        : column,
    );
  });

  saveCell(event: TxTableCellEditEvent<GalleryDeal>): void {
    this.lastEdit.set(event);
    this.editDeals.update((deals) =>
      deals.map((deal) =>
        deal.id === event.row.id ? { ...deal, [event.field]: event.value } : deal,
      ),
    );
  }

  private withHeaders(columns: TxTableColumn[]): TxTableColumn[] {
    const headers = this.columnHeaders();
    return columns.map((column) => ({ ...column, header: headers?.[column.field] ?? '' }));
  }
}
