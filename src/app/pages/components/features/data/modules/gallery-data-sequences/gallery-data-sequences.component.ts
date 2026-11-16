import { ChangeDetectionStrategy, Component, signal, viewChild } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { TxIcon } from '@tectra-ng/icons';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxButton } from '@tectra-ng/ui/button';
import {
  TxTimeline,
  TxTimelineContent,
  TxTimelineMarker,
  TxTimelineOpposite,
} from '@tectra-ng/ui/timeline';
import {
  TxVirtualScroller,
  TxVirtualScrollerItem,
  TxVirtualScrollerRange,
} from '@tectra-ng/ui/virtual-scroller';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { TxNumberPipe } from '@tectra-ng/utils/number';
import {
  GALLERY_ACTIVITY,
  GALLERY_ACTIVITY_COUNT,
  GALLERY_ACTIVITY_ROW_HEIGHT,
  GALLERY_TIMELINE_EVENTS,
} from '../../data/gallery-data-lists.data';

@Component({
  selector: 'moss-gallery-data-sequences',
  imports: [
    TranslocoDirective,
    TxIcon,
    TxAvatar,
    TxButton,
    TxTimeline,
    TxTimelineContent,
    TxTimelineMarker,
    TxTimelineOpposite,
    TxVirtualScroller,
    TxVirtualScrollerItem,
    TxDatePipe,
    TxNumberPipe,
    GallerySectionComponent,
  ],
  templateUrl: './gallery-data-sequences.component.html',
  styleUrl: './gallery-data-sequences.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryDataSequencesComponent {
  private readonly scroller = viewChild.required(TxVirtualScroller);

  protected readonly events = GALLERY_TIMELINE_EVENTS;
  protected readonly activity = GALLERY_ACTIVITY;
  protected readonly activityCount = GALLERY_ACTIVITY_COUNT;
  protected readonly rowHeight = GALLERY_ACTIVITY_ROW_HEIGHT;
  protected readonly visibleFrom = signal(1);
  protected readonly visibleTo = signal(1);

  changeRange(range: TxVirtualScrollerRange): void {
    this.visibleFrom.set(this.rowIndex(range.first) + 1);
    this.visibleTo.set(Math.min(this.rowIndex(range.last), GALLERY_ACTIVITY_COUNT));
  }

  scrollToEnd(): void {
    this.scroller().scrollToIndex(GALLERY_ACTIVITY_COUNT - 1, 'smooth');
  }

  scrollToStart(): void {
    this.scroller().scrollToIndex(0, 'smooth');
  }

  private rowIndex(position: TxVirtualScrollerRange['first']): number {
    return typeof position === 'number' ? position : position[0];
  }
}
