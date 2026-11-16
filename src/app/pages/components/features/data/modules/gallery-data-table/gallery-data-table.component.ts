import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective, translateObjectSignal, translateSignal } from '@jsverse/transloco';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxButton } from '@tectra-ng/ui/button';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import {
  TxSortOrder,
  TxTable,
  TxTableCell,
  TxTableColumn,
  TxTableEmpty,
  TxTableFooterCell,
} from '@tectra-ng/ui/table';
import { TxToggleSwitch } from '@tectra-ng/ui/toggle-switch';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { GALLERY_DATA_SCOPE } from '../../data/gallery-data-scope.data';
import {
  GALLERY_DEAL_COLUMNS,
  GALLERY_DEAL_PAGE_SIZE,
  GALLERY_DEAL_PAGE_SIZES,
  GALLERY_DEAL_STAGE_TONES,
  GALLERY_DEALS,
} from '../../data/gallery-data-table.data';
import { GalleryDeal } from '../../types/gallery-deal.interface';

@Component({
  selector: 'moss-gallery-data-table',
  imports: [
    FormsModule,
    TranslocoDirective,
    TxEmptyState,
    TxAmount,
    TxAvatar,
    TxButton,
    TxPill,
    TxProgressBar,
    TxTable,
    TxTableCell,
    TxTableEmpty,
    TxTableFooterCell,
    TxToggleSwitch,
    TxDatePipe,
    GallerySectionComponent,
  ],
  templateUrl: './gallery-data-table.component.html',
  styleUrl: './gallery-data-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryDataTableComponent {
  private columnHeaders = translateObjectSignal('columns', {}, GALLERY_DATA_SCOPE);
  private totalLabel = translateSignal('table.total', {}, GALLERY_DATA_SCOPE);

  protected readonly stageTones = GALLERY_DEAL_STAGE_TONES;
  protected readonly pageSizes = GALLERY_DEAL_PAGE_SIZES;
  protected readonly pageSize = GALLERY_DEAL_PAGE_SIZE;
  protected readonly isLoading = signal(false);
  protected readonly isEmpty = signal(false);
  protected readonly sortField = signal<string | null>('amount');
  protected readonly sortOrder = signal<TxSortOrder>('desc');
  protected readonly selection = signal<GalleryDeal | GalleryDeal[] | null>([]);
  protected readonly deals = computed(() => (this.isEmpty() ? [] : GALLERY_DEALS));
  protected readonly total = computed(() =>
    this.deals().reduce((sum, deal) => sum + deal.amount, 0),
  );
  protected readonly selectedDeals = computed(() => {
    const selection = this.selection();
    return Array.isArray(selection) ? selection : selection ? [selection] : [];
  });
  protected readonly selectedAmount = computed(() =>
    this.selectedDeals().reduce((sum, deal) => sum + deal.amount, 0),
  );
  protected readonly columns = computed<TxTableColumn[]>(() => {
    const headers = this.columnHeaders();
    const totalLabel = this.totalLabel();
    return GALLERY_DEAL_COLUMNS.map((column) => ({
      ...column,
      header: headers?.[column.field] ?? '',
      footer: column.field === 'company' ? totalLabel : undefined,
    }));
  });

  clearSelection(): void {
    this.selection.set([]);
  }
}
