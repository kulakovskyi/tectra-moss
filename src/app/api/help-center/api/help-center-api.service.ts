import { Observable } from 'rxjs';
import {
  HelpArticle,
  HelpArticlesQuery,
  HelpCategory,
  HelpFeedback,
  HelpFeedbackDraft,
} from '../dto/help-center.dto';
import { HelpLocale } from '../dto/help-locale.type';

export abstract class HelpCenterApiService {
  abstract listHelpCategories(locale: HelpLocale): Observable<HelpCategory[]>;
  abstract listHelpArticles(query: HelpArticlesQuery): Observable<HelpArticle[]>;
  abstract sendArticleFeedback(
    articleId: string,
    draft: HelpFeedbackDraft,
  ): Observable<HelpFeedback>;
}
