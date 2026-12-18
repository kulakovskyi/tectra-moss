import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { translateObjectSignal, TranslocoDirective } from '@jsverse/transloco';
import { GalleryPageComponent, GalleryTocLink } from '@moss-pages/components/shared/gallery';
import { GALLERY_CHARTS_SCOPE } from '../../data/gallery-charts-scope.data';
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
    GalleryPageComponent,
    TranslocoDirective,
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
  private tocTexts = translateObjectSignal('families', {}, GALLERY_CHARTS_SCOPE);
  private readonly fragmentScroll = scrollToFragmentOnLoad();

  protected readonly families = GALLERY_CHARTS_FAMILIES;

  protected readonly tocLinks = computed<GalleryTocLink[]>(() => {
    const texts = this.tocTexts() as Record<string, string> | undefined;
    return GALLERY_CHARTS_FAMILIES.map((item) => ({
      anchor: item.anchor,
      label: texts?.[item.key] ?? '',
    }));
  });
}
