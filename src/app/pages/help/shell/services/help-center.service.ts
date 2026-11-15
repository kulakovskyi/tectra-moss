import { Injectable, computed, inject, linkedSignal, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { translateSignal } from '@jsverse/transloco';
import { TxToastService } from '@tectra-ng/ui/toast';
import { txFilterState } from '@tectra-ng/utils/filter-state';
import { EMPTY, Observable, catchError, finalize, tap } from 'rxjs';
import { HelpArticle, HelpCenterApiService, HelpFeedback } from '@moss-api/help-center';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import { MossLanguageService } from '@moss-pages/shared/i18n';
import { HELP_INITIAL_FILTERS } from '../data/help-center.data';
import { HELP_CENTER_SCOPE } from '../data/help-center-scope.data';
import { HelpFilters } from '../types/help-filters.interface';

@Injectable()
export class HelpCenterService {
  private helpCenterApiService = inject(HelpCenterApiService);
  private mossLanguageService = inject(MossLanguageService);
  private apiErrorsService = inject(ApiErrorsService);
  private txToastService = inject(TxToastService);

  private feedbackToast = translateSignal('toasts.feedback', {}, HELP_CENTER_SCOPE);

  readonly filters = txFilterState<HelpFilters>({
    key: 'moss.help.filters',
    initial: HELP_INITIAL_FILTERS,
    url: true,
  });

  readonly categories = rxResource({
    params: () => this.mossLanguageService.currentLanguage(),
    stream: ({ params }) => this.helpCenterApiService.listHelpCategories(params),
  });

  private readonly articlesResource = rxResource({
    params: () => {
      const { category, search } = this.filters.value();
      return {
        locale: this.mossLanguageService.currentLanguage(),
        categoryId: search.trim() ? null : category || null,
        search: search.trim(),
      };
    },
    stream: ({ params }) => this.helpCenterApiService.listHelpArticles(params),
  });

  private readonly articleList = linkedSignal<HelpArticle[] | undefined, HelpArticle[] | undefined>(
    {
      source: () => (this.articlesResource.hasValue() ? this.articlesResource.value() : undefined),
      computation: (articles, previous) => articles ?? previous?.value,
    },
  );

  private readonly sentRatings = signal<Record<string, number>>({});

  readonly articles = this.articleList.asReadonly();
  readonly isArticlesLoading = this.articlesResource.isLoading;
  readonly articlesError = this.articlesResource.error;
  readonly isEmpty = computed(() => this.categories.hasValue() && !this.categories.value().length);
  readonly ratings = computed<Record<string, number | null>>(() =>
    Object.fromEntries(
      (this.articleList() ?? []).map((article) => [
        article.id,
        this.sentRatings()[article.id] ?? article.myRating,
      ]),
    ),
  );
  readonly sendingFeedbackId = signal<string | null>(null);
  readonly thanked = signal<Record<string, boolean>>({});

  selectCategory(category: string): void {
    this.filters.patch({ category, search: '', article: '' });
  }

  searchArticles(search: string): void {
    this.filters.patch({ search, article: '' });
  }

  openArticle(article: string): void {
    this.filters.patch({ article });
  }

  reloadHelpCenter(): void {
    this.categories.reload();
    this.articlesResource.reload();
  }

  rateArticle(articleId: string, rating: number): Observable<HelpFeedback> {
    this.sendingFeedbackId.set(articleId);
    return this.helpCenterApiService.sendArticleFeedback(articleId, { rating }).pipe(
      tap((feedback) => {
        this.sentRatings.update((ratings) => ({
          ...ratings,
          [feedback.articleId]: feedback.rating,
        }));
        this.thanked.update((thanked) => ({ ...thanked, [feedback.articleId]: true }));
        this.txToastService.success(this.feedbackToast());
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.sendingFeedbackId.set(null)),
    );
  }
}
