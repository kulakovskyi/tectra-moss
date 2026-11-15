import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { buildHttpParams, retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { HelpCenterApiService } from './help-center-api.service';
import {
  HelpArticle,
  HelpArticlesQuery,
  HelpCategory,
  HelpFeedback,
  HelpFeedbackDraft,
} from '../dto/help-center.dto';
import { HelpLocale } from '../dto/help-locale.type';

@Injectable({ providedIn: 'root' })
export class HelpCenterHttpApiService extends HelpCenterApiService {
  private httpClient = inject(HttpClient);
  private route = 'help-center';

  listHelpCategories(locale: HelpLocale): Observable<HelpCategory[]> {
    return this.httpClient
      .get<HelpCategory[]>(`${this.route}/categories`, { params: buildHttpParams({ locale }) })
      .pipe(retryHttpReads());
  }

  listHelpArticles(query: HelpArticlesQuery): Observable<HelpArticle[]> {
    return this.httpClient
      .get<HelpArticle[]>(`${this.route}/articles`, { params: buildHttpParams(query) })
      .pipe(retryHttpReads());
  }

  sendArticleFeedback(articleId: string, draft: HelpFeedbackDraft): Observable<HelpFeedback> {
    return this.httpClient.post<HelpFeedback>(
      `${this.route}/articles/${articleId}/feedback`,
      draft,
    );
  }
}
