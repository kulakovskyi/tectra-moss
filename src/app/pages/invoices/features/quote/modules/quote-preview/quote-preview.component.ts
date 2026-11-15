import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { QUOTE_PREVIEW_LINES } from '../../data/quote-wizard.data';
import { QuoteReviewLine } from '../../types/quote-review-line.interface';

@Component({
  selector: 'moss-quote-preview',
  imports: [TranslocoDirective, TxAmount, TxPluralFormPipe],
  templateUrl: './quote-preview.component.html',
  styleUrl: './quote-preview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class QuotePreviewComponent {
  readonly customerName = input<string>();
  readonly lines = input.required<QuoteReviewLine[]>();
  readonly total = input.required<number>();
  readonly currency = input.required<string>();

  protected readonly visibleLines = computed(() =>
    this.lines()
      .filter((line) => line.description)
      .slice(0, QUOTE_PREVIEW_LINES),
  );
  protected readonly hiddenCount = computed(
    () => this.lines().filter((line) => line.description).length - this.visibleLines().length,
  );
}
