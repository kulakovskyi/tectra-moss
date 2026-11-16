import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import { TxButton } from '@tectra-ng/ui/button';
import { TxField } from '@tectra-ng/ui/field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxProgressSpinner } from '@tectra-ng/ui/progress-spinner';
import { TxScrollPanel } from '@tectra-ng/ui/scroll-panel';
import { TxTag } from '@tectra-ng/ui/tag';
import { TxAutoFocus } from '@tectra-ng/utils/auto-focus';
import { TxBreakpoints } from '@tectra-ng/utils/breakpoint';
import { TxClipboard, TxCopy } from '@tectra-ng/utils/clipboard';
import { TxInView } from '@tectra-ng/utils/in-view';
import { TxScrollEnd } from '@tectra-ng/utils/scroll-end';
import { TxStopPropagation } from '@tectra-ng/utils/stop-propagation';
import { TxStyleClass } from '@tectra-ng/utils/style-class';
import { timer } from 'rxjs';
import {
  UTILITIES_API_KEY,
  UTILITIES_COMPACT_ROWS,
  UTILITIES_DARK_QUERY,
  UTILITIES_EVENT_PAGE,
  UTILITIES_EVENT_TOTAL,
  UTILITIES_INVOICE_LINK,
  UTILITIES_LOAD_DELAY_MS,
  UTILITIES_WIDE_QUERY,
} from '../../data/gallery-utilities.data';

@Component({
  selector: 'moss-utilities-dom',
  imports: [
    RouterLink,
    TranslocoDirective,
    GallerySectionComponent,
    TxAutoFocus,
    TxButton,
    TxCopy,
    TxField,
    TxInput,
    TxInView,
    TxPill,
    TxProgressSpinner,
    TxScrollEnd,
    TxScrollPanel,
    TxStopPropagation,
    TxStyleClass,
    TxTag,
  ],
  templateUrl: './utilities-dom.component.html',
  styleUrl: './utilities-dom.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UtilitiesDomComponent {
  private txBreakpoints = inject(TxBreakpoints);
  private txClipboard = inject(TxClipboard);
  private translocoService = inject(TranslocoService);
  private destroyRef = inject(DestroyRef);

  protected readonly apiKey = UTILITIES_API_KEY;
  protected readonly compactRows = UTILITIES_COMPACT_ROWS;
  protected readonly eventTotal = UTILITIES_EVENT_TOTAL;
  protected readonly isMobile = this.txBreakpoints.isMobile;
  protected readonly isTablet = this.txBreakpoints.isTablet;
  protected readonly isWide = this.txBreakpoints.matches(UTILITIES_WIDE_QUERY);
  protected readonly isDark = this.txBreakpoints.matches(UTILITIES_DARK_QUERY);

  protected readonly noteOpen = signal(false);
  protected readonly rowClicks = signal(0);
  protected readonly buttonClicks = signal(0);
  protected readonly copied = signal('');
  protected readonly entries = signal(0);
  protected readonly events = signal(
    Array.from({ length: UTILITIES_EVENT_PAGE }, (_, index) => index + 1),
  );
  protected readonly loadingEvents = signal(false);

  toggleNote(): void {
    this.noteOpen.update((open) => !open);
  }

  countRowClick(): void {
    this.rowClicks.update((count) => count + 1);
  }

  countButtonClick(): void {
    this.buttonClicks.update((count) => count + 1);
  }

  copyInvoiceLink(): void {
    void this.txClipboard.copy(UTILITIES_INVOICE_LINK, {
      message: this.translocoService.translate(
        `${MossTranslationScope.GalleryUtilities}.dom.clipboard.linkCopied`,
      ),
    });
  }

  loadMoreEvents(): void {
    this.loadingEvents.set(true);
    timer(UTILITIES_LOAD_DELAY_MS)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.events.update((events) => [
          ...events,
          ...Array.from({ length: UTILITIES_EVENT_PAGE }, (_, index) => events.length + index + 1),
        ]);
        this.loadingEvents.set(false);
      });
  }

  resetEvents(): void {
    this.events.set(Array.from({ length: UTILITIES_EVENT_PAGE }, (_, index) => index + 1));
  }
}
