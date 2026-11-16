import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { TxHoverEffect } from '@tectra-ng/blocks/hover-effect';
import { TxMascot } from '@tectra-ng/blocks/mascot';
import { TxAnalogClock } from '@tectra-ng/ui/analog-clock';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { TxCountdown } from '@tectra-ng/ui/countdown';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxToggleSwitch } from '@tectra-ng/ui/toggle-switch';
import { MS_IN_MINUTE, MS_IN_SECOND } from '@tectra-ng/utils/date';
import { TxDragScroll } from '@tectra-ng/utils/drag-scroll';
import {
  MEDIA_CLOCK_TOKENS,
  MEDIA_CLOCKS,
  MEDIA_ENDING_SOON_SECONDS,
  MEDIA_MASCOT_SIZE,
  MEDIA_MASCOT_STATES,
  MEDIA_OFFER_MINUTES,
  MEDIA_SHORT_TIMER_SECONDS,
  MEDIA_STAGES,
} from '../../data/gallery-media.data';

@Component({
  selector: 'moss-media-motion',
  imports: [
    FormsModule,
    TranslocoDirective,
    GallerySectionComponent,
    TxAnalogClock,
    TxButton,
    TxCard,
    TxCountdown,
    TxDragScroll,
    TxHoverEffect,
    TxMascot,
    TxPill,
    TxToggleSwitch,
  ],
  templateUrl: './media-motion.component.html',
  styleUrl: './media-motion.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MediaMotionComponent {
  protected readonly mascotStates = MEDIA_MASCOT_STATES;
  protected readonly mascotSize = MEDIA_MASCOT_SIZE;
  protected readonly clocks = MEDIA_CLOCKS;
  protected readonly clockTokens = MEDIA_CLOCK_TOKENS;
  protected readonly stages = MEDIA_STAGES;
  protected readonly shortTimer = MEDIA_SHORT_TIMER_SECONDS;
  protected readonly endingSoon = MEDIA_ENDING_SOON_SECONDS * MS_IN_SECOND;

  protected readonly playful = signal(true);
  protected readonly showSeconds = signal(true);
  protected readonly offerEnds = signal(Date.now() + MEDIA_OFFER_MINUTES * MS_IN_MINUTE);
  protected readonly timerRun = signal(0);
  protected readonly timerRuns = computed(() => [this.timerRun()]);
  protected readonly timerDone = signal(false);
  protected readonly paused = signal(false);
  protected readonly openedStage = signal('');
  protected readonly isDragging = signal(false);

  restartTimer(): void {
    this.timerDone.set(false);
    this.paused.set(false);
    this.timerRun.update((run) => run + 1);
  }

  togglePause(): void {
    this.paused.update((paused) => !paused);
  }

  resetOffer(): void {
    this.offerEnds.set(Date.now() + MEDIA_OFFER_MINUTES * MS_IN_MINUTE);
  }
}
