import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { translateSignal, TranslocoDirective } from '@jsverse/transloco';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { TxField } from '@tectra-ng/ui/field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { TxClock } from '@tectra-ng/utils/clock';
import { MS_IN_SECOND, TX_DATE_FORMATS, TxDatePipe } from '@tectra-ng/utils/date';
import { TxDebounceInput } from '@tectra-ng/utils/debounce-input';
import { TxGoBack } from '@tectra-ng/utils/go-back';
import { poll } from '@tectra-ng/utils/polling';
import { readTextStream } from '@tectra-ng/utils/stream';
import { TxTitle } from '@tectra-ng/utils/title';
import { defer, delay, finalize, of } from 'rxjs';
import {
  UTILITIES_DEBOUNCE_MS,
  UTILITIES_ENDING_SOON_SECONDS,
  UTILITIES_OFFER_SECONDS,
  UTILITIES_POLL_DELAY,
  UTILITIES_POLL_STEP,
  UTILITIES_STREAM_CHUNK_MS,
} from '../../data/gallery-utilities.data';
import { GALLERY_UTILITIES_SCOPE } from '../../data/gallery-utilities-scope.data';
import { fakeTextStream } from '../../functions/fake-text-stream';
import { GalleryExportJob } from '../../types/gallery-export-job.interface';

@Component({
  selector: 'moss-utilities-time',
  imports: [
    TranslocoDirective,
    GallerySectionComponent,
    TxButton,
    TxCard,
    TxDatePipe,
    TxDebounceInput,
    TxField,
    TxGoBack,
    TxInput,
    TxPill,
    TxProgressBar,
  ],
  templateUrl: './utilities-time.component.html',
  styleUrl: './utilities-time.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UtilitiesTimeComponent {
  private txClock = inject(TxClock);
  private txTitle = inject(TxTitle);
  private destroyRef = inject(DestroyRef);

  private answerText = translateSignal('time.stream.answer', {}, GALLERY_UTILITIES_SCOPE);
  private customTitle = translateSignal('time.title.custom', {}, GALLERY_UTILITIES_SCOPE);

  protected readonly timeFormat = TX_DATE_FORMATS.time;
  protected readonly debounceMs = UTILITIES_DEBOUNCE_MS;
  protected readonly now = this.txClock.now;
  protected readonly offerEnds = signal<number | null>(null);
  protected readonly offer = this.txClock.countdown(
    this.offerEnds,
    UTILITIES_ENDING_SOON_SECONDS * MS_IN_SECOND,
  );
  protected readonly offerSeconds = computed(() =>
    Math.ceil(this.offer.remainingMs() / MS_IN_SECOND),
  );
  protected readonly offerTone = computed(() =>
    this.offer.isExpired() ? 'neutral' : this.offer.isEndingSoon() ? 'danger' : 'success',
  );

  protected readonly keystrokes = signal(0);
  protected readonly debounced = signal('');
  protected readonly searches = signal(0);
  protected readonly job = signal<GalleryExportJob | null>(null);
  protected readonly requests = signal(0);
  protected readonly polling = signal(false);
  protected readonly answer = signal('');
  protected readonly streaming = signal(false);
  protected readonly titleChanged = signal(false);

  startOffer(): void {
    this.offerEnds.set(Date.now() + UTILITIES_OFFER_SECONDS * MS_IN_SECOND);
  }

  countKeystroke(): void {
    this.keystrokes.update((count) => count + 1);
  }

  runSearch(value: string): void {
    this.debounced.set(value);
    this.searches.update((count) => count + 1);
  }

  startExport(): void {
    this.polling.set(true);
    this.requests.set(0);
    this.job.set({ progress: 0, done: false });
    poll<GalleryExportJob>({
      request: (attempt) =>
        defer(() => {
          this.requests.update((count) => count + 1);
          const progress = Math.min(100, (attempt + 1) * UTILITIES_POLL_STEP);
          return of({ progress, done: progress >= 100 }).pipe(delay(150));
        }),
      isActive: (job) => !job.done,
      delay: UTILITIES_POLL_DELAY,
    })
      .pipe(
        finalize(() => this.polling.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((job) => this.job.set(job));
  }

  async streamAnswer(): Promise<void> {
    this.streaming.set(true);
    this.answer.set('');
    await readTextStream(fakeTextStream(this.answerText(), UTILITIES_STREAM_CHUNK_MS), (_, text) =>
      this.answer.set(text),
    );
    this.streaming.set(false);
  }

  changeTitle(): void {
    this.txTitle.setPage(this.customTitle(), { translate: false });
    this.titleChanged.set(true);
  }

  resetTitle(): void {
    this.txTitle.setPage('componentsUtilities');
    this.titleChanged.set(false);
  }
}
