import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { translateObjectSignal, TranslocoDirective } from '@jsverse/transloco';
import { GalleryPageComponent, GalleryTocLink } from '@moss-pages/components/shared/gallery';
import { GALLERY_FEEDBACK_SCOPE } from '../../data/gallery-feedback-scope.data';
import { GALLERY_FEEDBACK_SECTIONS } from '../../data/gallery-feedback.data';
import { provideGalleryFeedbackScope } from '../../providers/transloco.provider';
import { GalleryFeedbackMessagesComponent } from '../gallery-feedback-messages/gallery-feedback-messages.component';
import { GalleryFeedbackOverlaysComponent } from '../gallery-feedback-overlays/gallery-feedback-overlays.component';
import { GalleryFeedbackProgressComponent } from '../gallery-feedback-progress/gallery-feedback-progress.component';
import { GalleryFeedbackStatesComponent } from '../gallery-feedback-states/gallery-feedback-states.component';

@Component({
  selector: 'moss-gallery-feedback',
  imports: [
    GalleryPageComponent,
    TranslocoDirective,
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
  private tocTexts = translateObjectSignal('sections', {}, GALLERY_FEEDBACK_SCOPE);

  protected readonly sections = GALLERY_FEEDBACK_SECTIONS;

  protected readonly tocLinks = computed<GalleryTocLink[]>(() => {
    const texts = this.tocTexts() as Record<string, Record<string, string>> | undefined;
    return GALLERY_FEEDBACK_SECTIONS.map((item) => ({
      anchor: item.anchor,
      label: texts?.[item.key]?.['title'] ?? '',
    }));
  });
}
