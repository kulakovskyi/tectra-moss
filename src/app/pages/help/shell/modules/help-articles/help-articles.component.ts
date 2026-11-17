import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import {
  TxAccordion,
  TxAccordionContent,
  TxAccordionHeader,
  TxAccordionPanel,
  TxAccordionValue,
} from '@tectra-ng/ui/accordion';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { TxHighlightText } from '@tectra-ng/ui/highlight-text';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { TxTruncateText } from '@tectra-ng/ui/truncate-text';
import { TX_DATE_STYLES, TxDatePipe } from '@tectra-ng/utils/date';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { HelpArticle } from '@moss-api/help-center';
import { HELP_PREVIEW_LIMIT } from '../../data/help-center.data';
import { toArticleId } from '../../functions/to-article-id';
import { HelpRating } from '../../types/help-rating.interface';
import { HelpArticleFeedbackComponent } from '../help-article-feedback/help-article-feedback.component';

@Component({
  selector: 'moss-help-articles',
  imports: [
    TranslocoDirective,
    TxEmptyState,
    TxAccordion,
    TxAccordionContent,
    TxAccordionHeader,
    TxAccordionPanel,
    TxButton,
    TxCard,
    TxHighlightText,
    TxProgressBar,
    TxTruncateText,
    TxDatePipe,
    TxPluralFormPipe,
    HelpArticleFeedbackComponent,
  ],
  templateUrl: './help-articles.component.html',
  styleUrl: './help-articles.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HelpArticlesComponent {
  readonly articles = input.required<HelpArticle[]>();
  readonly heading = input.required<string>();
  readonly search = input('');
  readonly openId = input('');
  readonly isLoading = input(false);
  readonly ratings = input<Record<string, number | null>>({});
  readonly sendingId = input<string | null>(null);
  readonly thanked = input<Record<string, boolean>>({});

  readonly opened = output<string>();
  readonly rated = output<HelpRating>();
  readonly searchCleared = output();

  protected readonly HELP_PREVIEW_LIMIT = HELP_PREVIEW_LIMIT;
  protected readonly TX_DATE_STYLES = TX_DATE_STYLES;

  openArticle(value: TxAccordionValue): void {
    this.opened.emit(toArticleId(value));
  }
}
