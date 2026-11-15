import { TxIconName } from '@tectra-ng/icons';
import { HelpLocale } from './help-locale.type';

export interface HelpCategoryFixture {
  id: string;
  parentId: string | null;
  icon: TxIconName;
  title: Record<HelpLocale, string>;
}

export interface HelpArticleText {
  title: string;
  summary: string;
  body: string[];
}

export interface HelpArticleFixture {
  id: string;
  categoryId: string;
  readMinutes: number;
  updatedDaysAgo: number;
  rating: number | null;
  text: Record<HelpLocale, HelpArticleText>;
}
