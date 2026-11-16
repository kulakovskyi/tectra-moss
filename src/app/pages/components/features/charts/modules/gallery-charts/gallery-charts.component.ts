import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxTab, TxTabList, TxTabValue, TxTabs } from '@tectra-ng/ui/tabs';
import { GALLERY_CHARTS_FAMILIES } from '../../data/gallery-charts.data';
import { scrollToFragmentOnLoad } from '../../functions/scroll-to-fragment';
import { provideGalleryChartsScope } from '../../providers/transloco.provider';
import { ChartsColumnsComponent } from '../charts-columns/charts-columns.component';
import { ChartsFlowsComponent } from '../charts-flows/charts-flows.component';
import { ChartsSharesComponent } from '../charts-shares/charts-shares.component';
import { ChartsSpreadComponent } from '../charts-spread/charts-spread.component';
import { ChartsTrendsComponent } from '../charts-trends/charts-trends.component';

@Component({
  selector: 'moss-gallery-charts',
  imports: [
    TxTabs,
    TxTabList,
    TxTab,
    RouterLink,
    TranslocoDirective,
    TxPageHeader,
    ChartsColumnsComponent,
    ChartsFlowsComponent,
    ChartsSharesComponent,
    ChartsSpreadComponent,
    ChartsTrendsComponent,
  ],
  providers: [provideGalleryChartsScope()],
  templateUrl: './gallery-charts.component.html',
  styleUrl: './gallery-charts.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryChartsComponent {
  protected readonly activeAnchor = signal<TxTabValue | undefined>(undefined);
  private readonly fragmentScroll = scrollToFragmentOnLoad();

  protected readonly families = GALLERY_CHARTS_FAMILIES;
}
