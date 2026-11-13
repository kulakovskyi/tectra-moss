import { MossLanguage } from '../types/moss-language.type';

export const MOSS_LANGUAGES: readonly MossLanguage[] = ['us', 'ua'];

export const MOSS_DEFAULT_LANGUAGE: MossLanguage = 'us';

export const MOSS_LANGUAGE_STORAGE_KEY = 'moss.language';

export const MOSS_HTML_LANG: Readonly<Record<MossLanguage, string>> = { us: 'en', ua: 'uk' };
