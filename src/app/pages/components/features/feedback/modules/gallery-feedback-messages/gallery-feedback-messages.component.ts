import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import { TxButton } from '@tectra-ng/ui/button';
import { TxConfirmService } from '@tectra-ng/ui/confirm';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxToastService } from '@tectra-ng/ui/toast';
import { firstValueFrom, timer } from 'rxjs';
import {
  GALLERY_CONFIRM_DELAY_MS,
  GALLERY_MESSAGE_SAMPLES,
  GALLERY_MESSAGE_SIZES,
  GALLERY_MESSAGE_VARIANTS,
  GALLERY_TOAST_LOADING_MS,
  GALLERY_TOAST_PROGRESS_LIFE_MS,
  GALLERY_TOAST_UNDO_LIFE_MS,
} from '../../data/gallery-feedback.data';

@Component({
  selector: 'moss-gallery-feedback-messages',
  imports: [TranslocoDirective, TxButton, TxMessage, TxMessageActions, GallerySectionComponent],
  templateUrl: './gallery-feedback-messages.component.html',
  styleUrl: './gallery-feedback-messages.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryFeedbackMessagesComponent {
  private txToastService = inject(TxToastService);
  private txConfirmService = inject(TxConfirmService);
  private translocoService = inject(TranslocoService);
  private destroyRef = inject(DestroyRef);

  protected readonly samples = GALLERY_MESSAGE_SAMPLES;
  protected readonly variants = GALLERY_MESSAGE_VARIANTS;
  protected readonly sizes = GALLERY_MESSAGE_SIZES;
  protected readonly isLinkSent = signal(false);
  protected readonly isReportFailed = signal(true);
  protected readonly isTipShown = signal(true);
  protected readonly isDraftDeleted = signal(false);
  protected readonly answerKey = signal<string | null>(null);

  resendLink(): void {
    this.isLinkSent.set(true);
  }

  retryReport(): void {
    this.isReportFailed.set(false);
  }

  failReport(): void {
    this.isReportFailed.set(true);
  }

  hideTip(): void {
    this.isTipShown.set(false);
  }

  showTip(): void {
    this.isTipShown.set(true);
  }

  showSuccessToast(): void {
    this.txToastService.success(this.text('toast.texts.success'));
  }

  showInfoToast(): void {
    this.txToastService.info(this.text('toast.texts.info'));
  }

  showWarnToast(): void {
    this.txToastService.warn(this.text('toast.texts.warn'));
  }

  showErrorToast(): void {
    this.txToastService.error(this.text('toast.texts.error'));
  }

  showTitledToast(): void {
    this.txToastService.success(this.text('toast.texts.invited'), {
      title: this.text('toast.texts.invitedTitle'),
    });
  }

  showStickyToast(): void {
    this.txToastService.warn(this.text('toast.texts.sticky'), { sticky: true });
  }

  showProgressToast(): void {
    this.txToastService.info(this.text('toast.texts.progress'), {
      life: GALLERY_TOAST_PROGRESS_LIFE_MS,
      showProgress: true,
    });
  }

  deleteDraft(): void {
    this.isDraftDeleted.set(true);
    this.txToastService.info(this.text('toast.texts.deleted'), {
      life: GALLERY_TOAST_UNDO_LIFE_MS,
      actions: [{ label: this.text('toast.undo'), run: () => this.isDraftDeleted.set(false) }],
    });
  }

  restoreDraft(): void {
    this.isDraftDeleted.set(false);
  }

  exportReport(): void {
    const progress = this.txToastService.loading(this.text('toast.texts.exporting'));
    timer(GALLERY_TOAST_LOADING_MS)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() =>
        progress.update({
          severity: 'success',
          loading: false,
          text: this.text('toast.texts.exported'),
        }),
      );
  }

  clearToasts(): void {
    this.txToastService.clear();
  }

  async confirmPublish(): Promise<void> {
    const accepted = await this.txConfirmService.dialog({
      title: this.text('confirm.publish.title'),
      message: this.text('confirm.publish.message'),
      acceptLabel: this.text('confirm.publish.accept'),
      rejectLabel: this.text('confirm.cancel'),
    });
    this.answerKey.set(accepted ? 'published' : 'kept');
  }

  async confirmDelete(): Promise<void> {
    const accepted = await this.txConfirmService.dialog({
      title: this.text('confirm.delete.title'),
      message: this.text('confirm.delete.message'),
      severity: 'danger',
      icon: 'trash',
      acceptLabel: this.text('confirm.delete.accept'),
      rejectLabel: this.text('confirm.cancel'),
      accept: () =>
        firstValueFrom(timer(GALLERY_CONFIRM_DELAY_MS).pipe(takeUntilDestroyed(this.destroyRef))),
    });
    this.answerKey.set(accepted ? 'deleted' : 'kept');
    if (accepted) {
      this.txToastService.success(this.text('confirm.delete.done'));
    }
  }

  async confirmRemove(event: Event): Promise<void> {
    const accepted = await this.txConfirmService.popup(event, {
      message: this.text('confirm.remove.message'),
      severity: 'danger',
      acceptLabel: this.text('confirm.remove.accept'),
      rejectLabel: this.text('confirm.cancel'),
      placement: 'top',
    });
    this.answerKey.set(accepted ? 'removed' : 'kept');
  }

  private text(key: string): string {
    return this.translocoService.translate(`${MossTranslationScope.GalleryFeedback}.${key}`);
  }
}
