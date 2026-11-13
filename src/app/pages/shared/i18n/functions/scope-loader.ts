import { InlineLoader, Translation } from '@jsverse/transloco';
import { MOSS_LANGUAGES } from '../data/moss-languages.data';
import { MossLanguage } from '../types/moss-language.type';

export function scopeLoader(
  importer: (language: MossLanguage, root: string) => Promise<Translation>,
  root = 'i18n',
): InlineLoader {
  return Object.fromEntries(
    MOSS_LANGUAGES.map((language) => [language, () => importer(language, root)]),
  );
}
