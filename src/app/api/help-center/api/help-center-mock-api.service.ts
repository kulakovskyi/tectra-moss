import { Injectable, inject, signal } from '@angular/core';
import { MS_IN_DAY } from '@tectra-ng/utils/date';
import { Observable, defer, map, shareReplay, switchMap, tap } from 'rxjs';
import { MockBackendService, notFoundError, validationError } from '@moss-api/shared/http';
import { HelpCenterApiService } from './help-center-api.service';
import {
  HelpArticle,
  HelpArticlesQuery,
  HelpCategory,
  HelpFeedback,
  HelpFeedbackDraft,
} from '../dto/help-center.dto';
import { HelpArticleFixture, HelpCategoryFixture } from '../dto/help-center-fixture.dto';
import { HelpLocale } from '../dto/help-locale.type';

@Injectable({ providedIn: 'root' })
export class HelpCenterMockApiService extends HelpCenterApiService {
  private mockBackendService = inject(MockBackendService);
  private readonly categories = signal<readonly HelpCategoryFixture[]>([]);
  private readonly articles = signal<readonly HelpArticleFixture[]>([]);
  private readonly ratings = signal<Record<string, number>>({});
  private readonly ready = defer(() => import('../data/help-center-fixtures.data')).pipe(
    tap((data) => {
      this.categories.set(data.HELP_CATEGORY_FIXTURES);
      this.articles.set(data.HELP_ARTICLE_FIXTURES);
      this.ratings.set(
        Object.fromEntries(
          data.HELP_ARTICLE_FIXTURES.filter((article) => article.rating !== null).map((article) => [
            article.id,
            article.rating ?? 0,
          ]),
        ),
      );
    }),
    map(() => true),
    shareReplay(1),
  );

  listHelpCategories(locale: HelpLocale): Observable<HelpCategory[]> {
    return this.answer(() =>
      this.mockBackendService.visibleRows(this.categories()).map((category) => ({
        id: category.id,
        parentId: category.parentId,
        title: category.title[locale],
        icon: category.icon,
        articleCount: this.articles().filter((article) =>
          this.categoryIds(category.id).includes(article.categoryId),
        ).length,
      })),
    );
  }

  listHelpArticles(query: HelpArticlesQuery): Observable<HelpArticle[]> {
    return this.answer(() => {
      const search = query.search.trim().toLowerCase();
      const categoryIds = query.categoryId ? this.categoryIds(query.categoryId) : null;
      const now = Date.now();
      return this.mockBackendService
        .visibleRows(this.articles())
        .filter((article) => !categoryIds || categoryIds.includes(article.categoryId))
        .map((article) => ({ article, text: article.text[query.locale] }))
        .filter(
          ({ text }) =>
            !search ||
            [text.title, text.summary, ...text.body].some((value) =>
              value.toLowerCase().includes(search),
            ),
        )
        .map(({ article, text }) => ({
          id: article.id,
          categoryId: article.categoryId,
          title: text.title,
          summary: text.summary,
          body: text.body,
          readMinutes: article.readMinutes,
          updatedAt: new Date(now - article.updatedDaysAgo * MS_IN_DAY).toISOString(),
          myRating: this.ratings()[article.id] ?? null,
        }));
    });
  }

  sendArticleFeedback(articleId: string, draft: HelpFeedbackDraft): Observable<HelpFeedback> {
    return this.answer(() => {
      if (!this.articles().some((article) => article.id === articleId)) {
        throw notFoundError();
      }
      if (!Number.isInteger(draft.rating) || draft.rating < 1 || draft.rating > 5) {
        throw validationError({ rating: 'invalid' });
      }
      this.ratings.update((ratings) => ({ ...ratings, [articleId]: draft.rating }));
      return { articleId, rating: draft.rating };
    });
  }

  private answer<T>(answer: () => T): Observable<T> {
    return this.ready.pipe(switchMap(() => this.mockBackendService.respond(answer)));
  }

  private categoryIds(id: string): string[] {
    return [
      id,
      ...this.categories()
        .filter((category) => category.parentId === id)
        .map((category) => category.id),
    ];
  }
}
