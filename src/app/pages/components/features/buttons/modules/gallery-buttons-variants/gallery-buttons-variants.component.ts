import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  output,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import { TxButtonGroup } from '@tectra-ng/ui/button-group';
import { TxOverlayBadge } from '@tectra-ng/ui/overlay-badge';
import { TxTooltip } from '@tectra-ng/ui/tooltip';
import { timer } from 'rxjs';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import {
  GALLERY_BUTTONS_LOADING_MS,
  GALLERY_BUTTONS_PERIODS,
  GALLERY_BUTTONS_SEVERITIES,
  GALLERY_BUTTONS_SIZES,
  GALLERY_BUTTONS_VARIANTS,
} from '../../data/gallery-buttons.data';

@Component({
  selector: 'moss-gallery-buttons-variants',
  imports: [
    TranslocoDirective,
    TxButton,
    TxButtonGroup,
    TxOverlayBadge,
    TxTooltip,
    GallerySectionComponent,
  ],
  templateUrl: './gallery-buttons-variants.component.html',
  styleUrl: './gallery-buttons-variants.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryButtonsVariantsComponent {
  private destroyRef = inject(DestroyRef);

  readonly action = output<string>();

  protected readonly severities = GALLERY_BUTTONS_SEVERITIES;
  protected readonly variants = GALLERY_BUTTONS_VARIANTS;
  protected readonly sizes = GALLERY_BUTTONS_SIZES;
  protected readonly periods = GALLERY_BUTTONS_PERIODS;

  protected readonly pendingButton = signal<string | null>(null);
  protected readonly period = signal<string>('week');
  protected readonly alignment = signal<string>('left');

  pressButton(label: string): void {
    this.action.emit(label);
  }

  runSlowAction(id: string, label: string): void {
    this.pendingButton.set(id);
    timer(GALLERY_BUTTONS_LOADING_MS)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.pendingButton.set(null);
        this.action.emit(label);
      });
  }

  pickPeriod(period: string, label: string): void {
    this.period.set(period);
    this.action.emit(label);
  }

  pickAlignment(alignment: string, label: string): void {
    this.alignment.set(alignment);
    this.action.emit(label);
  }
}
