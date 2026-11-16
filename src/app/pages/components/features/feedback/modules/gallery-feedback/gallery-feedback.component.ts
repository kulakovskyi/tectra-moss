import { ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxTab, TxTabList, TxTabValue, TxTabs } from '@tectra-ng/ui/tabs';
import { GALLERY_FEEDBACK_SECTIONS } from '../../data/gallery-feedback.data';
import { provideGalleryFeedbackScope } from '../../providers/transloco.provider';
import { GalleryFeedbackMessagesComponent } from '../gallery-feedback-messages/gallery-feedback-messages.component';
import { GalleryFeedbackOverlaysComponent } from '../gallery-feedback-overlays/gallery-feedback-overlays.component';
import { GalleryFeedbackProgressComponent } from '../gallery-feedback-progress/gallery-feedback-progress.component';
import { GalleryFeedbackStatesComponent } from '../gallery-feedback-states/gallery-feedback-states.component';

@Component({
  selector: 'moss-gallery-feedback',
  imports: [
    TxTabs,
    TxTabList,
    TxTab,
    RouterLink,
    TranslocoDirective,
    TxPageHeader,
    GalleryFeedbackMessagesComponent,
    GalleryFeedbackOverlaysComponent,
    GalleryFeedbackProgressComponent,
    GalleryFeedbackStatesComponent,
  ],
  providers: [provideGalleryFeedbackScope()],
  templateUrl: './gallery-feedback.component.html',
  styleUrl: './gallery-feedback.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryFeedbackComponent {
  private viewportScroller = inject(ViewportScroller);

  protected readonly activeAnchor = signal<TxTabValue | undefined>(undefined);

  protected readonly sections = GALLERY_FEEDBACK_SECTIONS;

  scrollToSection(anchor: string): void {
    this.viewportScroller.scrollToAnchor(anchor);
  }
}
