import { ProviderScope } from '@jsverse/transloco';
import { scopeLoader } from '../functions/scope-loader';
import { MossTranslationScope } from '../types/moss-translation-scope.enum';

export const TITLES_SCOPE: ProviderScope = {
  scope: MossTranslationScope.Titles,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};

export const TITLES_PROBE_KEY = 'home';
