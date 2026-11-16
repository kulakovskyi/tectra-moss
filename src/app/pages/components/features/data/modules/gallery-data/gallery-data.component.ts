import { ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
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
    RouterLink,
    TranslocoDirective,
    TxPageHeader,
    TxButton,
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
  private viewportScroller = inject(ViewportScroller);

  protected readonly sections = GALLERY_DATA_SECTIONS;

  scrollToSection(anchor: string): void {
    this.viewportScroller.scrollToAnchor(anchor);
  }
}
