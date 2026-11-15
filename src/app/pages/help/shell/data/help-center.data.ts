import { HelpFilters } from '../types/help-filters.interface';

export const HELP_INITIAL_FILTERS: HelpFilters = {
  category: '',
  search: '',
  article: '',
};

export const HELP_PREVIEW_LIMITS = { mobile: 34, tablet: 64, desktop: 92 };

export const HELP_SUPPORT_EMAIL = 'support@moss.example.com';

export const HELP_SUPPORT_REPLY_HOURS = 4;

export const HELP_SKELETON_ARTICLES = [1, 2, 3, 4, 5];

export const HELP_SKELETON_CATEGORIES = [1, 2, 3, 4, 5, 6];

export const HELP_ALL_CATEGORIES_KEY = 'all';
