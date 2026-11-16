import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import {
  TxDataView,
  TxDataViewGrid,
  TxDataViewHeader,
  TxDataViewLayout,
  TxDataViewLayoutSwitch,
  TxDataViewList,
} from '@tectra-ng/ui/data-view';
import { TxPaginator } from '@tectra-ng/ui/paginator';
import { TxTag } from '@tectra-ng/ui/tag';
import { TxToggleSwitch } from '@tectra-ng/ui/toggle-switch';
import {
  GALLERY_COMPANIES,
  GALLERY_COMPANY_PAGE_SIZE,
  GALLERY_JUMP_INPUT_TOKENS,
  GALLERY_PAGINATOR_PAGE_SIZE,
  GALLERY_PAGINATOR_SIZES,
  GALLERY_PAGINATOR_TOTAL,
} from '../../data/gallery-data-lists.data';

@Component({
  selector: 'moss-gallery-data-collections',
  imports: [
    FormsModule,
    TranslocoDirective,
    TxAmount,
    TxAvatar,
    TxDataView,
    TxDataViewGrid,
    TxDataViewHeader,
    TxDataViewLayoutSwitch,
    TxDataViewList,
    TxPaginator,
    TxTag,
    TxToggleSwitch,
    GallerySectionComponent,
  ],
  templateUrl: './gallery-data-collections.component.html',
  styleUrl: './gallery-data-collections.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryDataCollectionsComponent {
  protected readonly companies = GALLERY_COMPANIES;
  protected readonly companyPageSize = GALLERY_COMPANY_PAGE_SIZE;
  protected readonly total = GALLERY_PAGINATOR_TOTAL;
  protected readonly pageSizes = GALLERY_PAGINATOR_SIZES;
  protected readonly pageSize = GALLERY_PAGINATOR_PAGE_SIZE;
  protected readonly jumpInputTokens = GALLERY_JUMP_INPUT_TOKENS;
  protected readonly layout = signal<TxDataViewLayout>('grid');
  protected readonly first = signal(0);
  protected readonly rows = signal(GALLERY_PAGINATOR_PAGE_SIZE);
  protected readonly jumpFirst = signal(0);
  protected readonly compactFirst = signal(GALLERY_PAGINATOR_PAGE_SIZE * 5);
  protected readonly isDisabled = signal(true);
  protected readonly pageRange = computed(() => ({
    from: this.first() + 1,
    to: Math.min(this.first() + this.rows(), this.total),
    total: this.total,
  }));
  protected readonly jumpPage = computed(
    () => Math.floor(this.jumpFirst() / GALLERY_PAGINATOR_PAGE_SIZE) + 1,
  );
}
