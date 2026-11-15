import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxRating } from '@tectra-ng/ui/rating';

@Component({
  selector: 'moss-help-article-feedback',
  imports: [FormsModule, TranslocoDirective, TxRating],
  templateUrl: './help-article-feedback.component.html',
  styleUrl: './help-article-feedback.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HelpArticleFeedbackComponent {
  readonly rating = input<number | null>(null);
  readonly isSending = input(false);
  readonly thanked = input(false);

  readonly rated = output<number>();

  rateArticle(rating: number | null): void {
    if (rating) {
      this.rated.emit(rating);
    }
  }
}
