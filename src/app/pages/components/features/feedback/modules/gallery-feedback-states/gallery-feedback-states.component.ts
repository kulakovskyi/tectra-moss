import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxNetworkService, TxNetworkStatus } from '@tectra-ng/blocks/network-status';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxBadge } from '@tectra-ng/ui/badge';
import { TxButton } from '@tectra-ng/ui/button';
import { TxOverlayBadge } from '@tectra-ng/ui/overlay-badge';
import { TxTag } from '@tectra-ng/ui/tag';
import {
  GALLERY_BADGE_MAX,
  GALLERY_BADGE_SAMPLES,
  GALLERY_EMPTY_TONES,
  GALLERY_INBOX_UNREAD,
  GALLERY_ONLINE_PERSON,
} from '../../data/gallery-feedback.data';

@Component({
  selector: 'moss-gallery-feedback-states',
  imports: [
    TranslocoDirective,
    TxEmptyState,
    TxNetworkStatus,
    TxAvatar,
    TxBadge,
    TxButton,
    TxOverlayBadge,
    TxTag,
    GallerySectionComponent,
  ],
  providers: [TxNetworkService],
  templateUrl: './gallery-feedback-states.component.html',
  styleUrl: './gallery-feedback-states.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryFeedbackStatesComponent {
  private txNetworkService = inject(TxNetworkService);

  protected readonly emptyTones = GALLERY_EMPTY_TONES;
  protected readonly badgeSamples = GALLERY_BADGE_SAMPLES;
  protected readonly badgeMax = GALLERY_BADGE_MAX;
  protected readonly onlinePerson = GALLERY_ONLINE_PERSON;
  protected readonly networkState = this.txNetworkService.status;
  protected readonly isOffline = computed(() => this.networkState() === 'offline');
  protected readonly unread = signal(GALLERY_INBOX_UNREAD);

  goOffline(): void {
    this.txNetworkService.markOffline();
  }

  goOnline(): void {
    this.txNetworkService.markOnline();
  }

  addMessage(): void {
    this.unread.update((count) => count + 1);
  }

  addManyMessages(): void {
    this.unread.update((count) => count + GALLERY_BADGE_MAX);
  }

  readMessages(): void {
    this.unread.set(0);
  }
}
