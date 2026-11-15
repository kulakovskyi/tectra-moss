import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { TranslocoDirective, translateSignal } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxTreeNode } from '@tectra-ng/ui/tree';
import { HelpCategory } from '@moss-api/help-center';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { HELP_ALL_CATEGORIES_KEY, HELP_SUPPORT_EMAIL } from '../../data/help-center.data';
import { HELP_CENTER_SCOPE } from '../../data/help-center-scope.data';
import { toHelpTree } from '../../functions/to-help-tree';
import { provideHelpCenterScope } from '../../providers/transloco.provider';
import { HelpCenterService } from '../../services/help-center.service';
import { HelpRating } from '../../types/help-rating.interface';
import { HelpArticlesComponent } from '../help-articles/help-articles.component';
import { HelpCategoriesComponent } from '../help-categories/help-categories.component';
import { HelpSearchComponent } from '../help-search/help-search.component';
import { HelpSkeletonComponent } from '../help-skeleton/help-skeleton.component';
import { HelpSupportComponent } from '../help-support/help-support.component';

@Component({
  selector: 'moss-help-center',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxButton,
    TxMessage,
    TxMessageActions,
    ErrorMessagePipe,
    HelpArticlesComponent,
    HelpCategoriesComponent,
    HelpSearchComponent,
    HelpSkeletonComponent,
    HelpSupportComponent,
  ],
  providers: [provideHelpCenterScope(), HelpCenterService],
  templateUrl: './help-center.component.html',
  styleUrl: './help-center.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HelpCenterComponent {
  private helpCenterService = inject(HelpCenterService);
  private destroyRef = inject(DestroyRef);

  private allArticlesText = translateSignal('articles.all', {}, HELP_CENTER_SCOPE);
  private resultsText = translateSignal('articles.results', {}, HELP_CENTER_SCOPE);

  protected readonly supportEmail = HELP_SUPPORT_EMAIL;
  protected readonly filters = this.helpCenterService.filters;
  protected readonly categories = this.helpCenterService.categories;
  protected readonly articles = this.helpCenterService.articles;
  protected readonly isArticlesLoading = this.helpCenterService.isArticlesLoading;
  protected readonly articlesError = this.helpCenterService.articlesError;
  protected readonly isEmpty = this.helpCenterService.isEmpty;
  protected readonly ratings = this.helpCenterService.ratings;
  protected readonly sendingFeedbackId = this.helpCenterService.sendingFeedbackId;
  protected readonly thanked = this.helpCenterService.thanked;

  private readonly categoryList = computed(() =>
    this.categories.hasValue() ? this.categories.value() : [],
  );

  protected readonly nodes = computed<TxTreeNode<HelpCategory>[]>(() => {
    const categories = this.categoryList();
    const total = categories
      .filter((category) => !category.parentId)
      .reduce((sum, category) => sum + category.articleCount, 0);
    const all: HelpCategory = {
      id: HELP_ALL_CATEGORIES_KEY,
      parentId: null,
      title: this.allArticlesText(),
      icon: 'book',
      articleCount: total,
    };
    return [
      { key: all.id, label: all.title, icon: all.icon, data: all, leaf: true },
      ...toHelpTree(categories),
    ];
  });

  protected readonly expandedKeys = computed(() =>
    this.categoryList()
      .filter((category) => category.parentId)
      .map((category) => category.parentId ?? ''),
  );

  protected readonly selectedKey = computed(() => {
    const { category, search } = this.filters.value();
    return search ? '' : category || HELP_ALL_CATEGORIES_KEY;
  });

  protected readonly heading = computed(() => {
    const { category, search } = this.filters.value();
    if (search) {
      return this.resultsText();
    }
    return (
      this.categoryList().find((item) => item.id === category)?.title ?? this.allArticlesText()
    );
  });

  protected readonly results = computed(() => this.articles()?.length ?? null);

  searchArticles(search: string): void {
    this.helpCenterService.searchArticles(search);
  }

  selectCategory(key: string): void {
    this.helpCenterService.selectCategory(key === HELP_ALL_CATEGORIES_KEY ? '' : key);
  }

  openArticle(id: string): void {
    this.helpCenterService.openArticle(id);
  }

  reloadHelpCenter(): void {
    this.helpCenterService.reloadHelpCenter();
  }

  rateArticle(rating: HelpRating): void {
    this.helpCenterService
      .rateArticle(rating.articleId, rating.rating)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe();
  }
}
