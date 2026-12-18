import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { translateObjectSignal, TranslocoDirective } from '@jsverse/transloco';
import { GalleryPageComponent, GalleryTocLink } from '@moss-pages/components/shared/gallery';
import { GALLERY_DATA_SCOPE } from '../../data/gallery-data-scope.data';
import { GALLERY_DATA_SECTIONS } from '../../data/gallery-data.data';
import { provideGalleryDataScope } from '../../providers/transloco.provider';
import { GalleryDataCollectionsComponent } from '../gallery-data-collections/gallery-data-collections.component';
import { GalleryDataSequencesComponent } from '../gallery-data-sequences/gallery-data-sequences.component';
import { GalleryDataTableFeaturesComponent } from '../gallery-data-table-features/gallery-data-table-features.component';
import { GalleryDataTableComponent } from '../gallery-data-table/gallery-data-table.component';
import { GalleryDataTreesComponent } from '../gallery-data-trees/gallery-data-trees.component';

@Component({
  selector: 'moss-gallery-data',
  imports: [
    GalleryPageComponent,
    TranslocoDirective,
    GalleryDataTableComponent,
    GalleryDataTableFeaturesComponent,
    GalleryDataTreesComponent,
    GalleryDataCollectionsComponent,
    GalleryDataSequencesComponent,
  ],
  providers: [provideGalleryDataScope()],
  templateUrl: './gallery-data.component.html',
  styleUrl: './gallery-data.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryDataComponent {
  private tocTexts = translateObjectSignal('sections', {}, GALLERY_DATA_SCOPE);

  protected readonly sections = GALLERY_DATA_SECTIONS;

  protected readonly tocLinks = computed<GalleryTocLink[]>(() => {
    const texts = this.tocTexts() as Record<string, Record<string, string>> | undefined;
    return GALLERY_DATA_SECTIONS.map((item) => ({
      anchor: item.anchor,
      label: texts?.[item.key]?.['title'] ?? '',
    }));
  });
}
