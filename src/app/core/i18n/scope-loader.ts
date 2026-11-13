import { InlineLoader, Translation } from '@jsverse/transloco';
import { MOSS_LANGUAGES } from './moss-language.data';
import { MossLanguage } from './moss-language.models';

export function scopeLoader(
  importer: (language: MossLanguage) => Promise<Translation>,
): InlineLoader {
  return Object.fromEntries(MOSS_LANGUAGES.map((language) => [language, () => importer(language)]));
}
