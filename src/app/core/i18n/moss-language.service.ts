import { DOCUMENT, Injectable, inject, signal } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { injectStorage } from '@tectra-ng/utils/filter-state';
import {
  MOSS_DEFAULT_LANGUAGE,
  MOSS_HTML_LANG,
  MOSS_LANGUAGE_STORAGE_KEY,
  MOSS_LANGUAGES,
} from './moss-language.data';
import { MossLanguage } from './moss-language.models';

@Injectable({ providedIn: 'root' })
export class MossLanguageService {
  private translocoService = inject(TranslocoService);
  private localeService = inject(TxLocaleService);
  private document = inject(DOCUMENT);
  private storage = injectStorage();

  private readonly language = signal<MossLanguage>(MOSS_DEFAULT_LANGUAGE);
  readonly currentLanguage = this.language.asReadonly();
  readonly languages = MOSS_LANGUAGES;

  restoreLanguage(): Promise<void> {
    return this.setLanguage(this.storedLanguage());
  }

  async setLanguage(language: MossLanguage): Promise<void> {
    this.language.set(language);
    this.translocoService.setActiveLang(language);
    this.storage.setItem(MOSS_LANGUAGE_STORAGE_KEY, language);
    this.document.documentElement.setAttribute('lang', MOSS_HTML_LANG[language]);
    await this.localeService.setLocale(language);
  }

  private storedLanguage(): MossLanguage {
    const stored = this.storage.getItem(MOSS_LANGUAGE_STORAGE_KEY);
    return MOSS_LANGUAGES.find((language) => language === stored) ?? MOSS_DEFAULT_LANGUAGE;
  }
}
