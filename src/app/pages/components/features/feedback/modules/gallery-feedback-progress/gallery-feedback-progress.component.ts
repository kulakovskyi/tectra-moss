import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxButton } from '@tectra-ng/ui/button';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { TxProgressSpinner } from '@tectra-ng/ui/progress-spinner';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxStatusIcon } from '@tectra-ng/ui/status-icon';
import { TxToggleSwitch } from '@tectra-ng/ui/toggle-switch';
import { interval, map, takeWhile, timer } from 'rxjs';
import {
  GALLERY_PROGRESS_SAMPLES,
  GALLERY_SAVE_DELAY_MS,
  GALLERY_SKELETON_CONTACT,
  GALLERY_STATUS_SAMPLES,
  GALLERY_UPLOAD_STEP,
  GALLERY_UPLOAD_TICK_MS,
} from '../../data/gallery-feedback.data';

@Component({
  selector: 'moss-gallery-feedback-progress',
  imports: [
    FormsModule,
    TranslocoDirective,
    TxAmount,
    TxAvatar,
    TxButton,
    TxProgressBar,
    TxProgressSpinner,
    TxSkeleton,
    TxStatusIcon,
    TxToggleSwitch,
    GallerySectionComponent,
  ],
  templateUrl: './gallery-feedback-progress.component.html',
  styleUrl: './gallery-feedback-progress.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryFeedbackProgressComponent {
  private destroyRef = inject(DestroyRef);

  protected readonly progressSamples = GALLERY_PROGRESS_SAMPLES;
  protected readonly statusSamples = GALLERY_STATUS_SAMPLES;
  protected readonly contact = GALLERY_SKELETON_CONTACT;
  protected readonly isSaving = signal(false);
  protected readonly upload = signal(0);
  protected readonly isUploading = signal(false);
  protected readonly isCardLoading = signal(true);

  saveChanges(): void {
    this.isSaving.set(true);
    timer(GALLERY_SAVE_DELAY_MS)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.isSaving.set(false));
  }

  startUpload(): void {
    this.upload.set(0);
    this.isUploading.set(true);
    interval(GALLERY_UPLOAD_TICK_MS)
      .pipe(
        map((tick) => Math.min(100, (tick + 1) * GALLERY_UPLOAD_STEP)),
        takeWhile((value) => value < 100, true),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((value) => {
        this.upload.set(value);
        this.isUploading.set(value < 100);
      });
  }
}
