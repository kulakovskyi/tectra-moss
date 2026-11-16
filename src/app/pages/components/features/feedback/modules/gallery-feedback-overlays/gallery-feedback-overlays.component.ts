import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxButton } from '@tectra-ng/ui/button';
import { TxDialogService, TxDialogSize, TxDrawerPosition } from '@tectra-ng/ui/dialog';
import { TxDrawer, TxDrawerFooter } from '@tectra-ng/ui/drawer';
import { TxInput } from '@tectra-ng/ui/input';
import { TxInputGroup } from '@tectra-ng/ui/input-group';
import { TxPopover, TxPopoverHeader, TxPopoverTrigger } from '@tectra-ng/ui/popover';
import { TxToastService } from '@tectra-ng/ui/toast';
import { TxTooltip } from '@tectra-ng/ui/tooltip';
import { TxCopy } from '@tectra-ng/utils/clipboard';
import {
  GALLERY_DIALOG_SIZES,
  GALLERY_DRAWER_DEAL,
  GALLERY_DRAWER_SIDES,
  GALLERY_NOTICES,
  GALLERY_SHARE_LINK,
  GALLERY_TOOLTIP_SIDES,
} from '../../data/gallery-feedback.data';
import { GalleryInviteDialogComponent } from '../../modals/gallery-invite-dialog/gallery-invite-dialog.component';
import { GalleryInviteDialogData } from '../../types/gallery-invite-dialog-data.interface';

@Component({
  selector: 'moss-gallery-feedback-overlays',
  imports: [
    TranslocoDirective,
    TxAmount,
    TxAvatar,
    TxButton,
    TxDrawer,
    TxDrawerFooter,
    TxInput,
    TxInputGroup,
    TxPopover,
    TxPopoverHeader,
    TxPopoverTrigger,
    TxTooltip,
    TxCopy,
    GallerySectionComponent,
  ],
  templateUrl: './gallery-feedback-overlays.component.html',
  styleUrl: './gallery-feedback-overlays.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryFeedbackOverlaysComponent {
  private txDialogService = inject(TxDialogService);
  private txToastService = inject(TxToastService);
  private translocoService = inject(TranslocoService);
  private destroyRef = inject(DestroyRef);

  protected readonly dialogSizes = GALLERY_DIALOG_SIZES;
  protected readonly drawerSides = GALLERY_DRAWER_SIDES;
  protected readonly tooltipSides = GALLERY_TOOLTIP_SIDES;
  protected readonly shareLink = GALLERY_SHARE_LINK;
  protected readonly notices = GALLERY_NOTICES;
  protected readonly deal = GALLERY_DRAWER_DEAL;
  protected readonly lastInvite = signal<string | null>(null);
  protected readonly drawerSide = signal<TxDrawerPosition>('right');
  protected readonly isDrawerOpen = signal(false);
  protected readonly unread = signal(3);

  openInvite(size: TxDialogSize): void {
    this.txDialogService
      .open<GalleryInviteDialogComponent, GalleryInviteDialogData, string>(
        GalleryInviteDialogComponent,
        { data: { size }, size },
      )
      .closed.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((email) => this.confirmInvite(email));
  }

  openDrawer(side: TxDrawerPosition): void {
    this.drawerSide.set(side);
    this.isDrawerOpen.set(true);
  }

  closeDrawer(): void {
    this.isDrawerOpen.set(false);
  }

  markAllRead(): void {
    this.unread.set(0);
  }

  private confirmInvite(email: string | undefined): void {
    if (!email) {
      return;
    }
    this.lastInvite.set(email);
    this.txToastService.success(
      this.translocoService.translate(`${MossTranslationScope.GalleryFeedback}.dialog.sentTo`, {
        email,
      }),
    );
  }
}
