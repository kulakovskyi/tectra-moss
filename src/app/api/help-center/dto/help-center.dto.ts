import { TxIconName } from '@tectra-ng/icons';
import { HelpLocale } from './help-locale.type';

export interface HelpCategory {
  id: string;
  parentId: string | null;
  title: string;
  icon: TxIconName;
  articleCount: number;
}

export interface HelpArticle {
  id: string;
  categoryId: string;
  title: string;
  summary: string;
  body: string[];
  readMinutes: number;
  updatedAt: string;
  myRating: number | null;
}

export interface HelpArticlesQuery {
  locale: HelpLocale;
  categoryId: string | null;
  search: string;
}

export interface HelpFeedbackDraft {
  rating: number;
}

export interface HelpFeedback {
  articleId: string;
  rating: number;
}
