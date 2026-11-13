import { DOCUMENT, Injectable, effect, inject, signal, untracked } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { injectStorage } from '@tectra-ng/utils/filter-state';
import {
  MOSS_DEFAULT_LANGUAGE,
  MOSS_HTML_LANG,
  MOSS_LANGUAGE_STORAGE_KEY,
  MOSS_LANGUAGES,
} from '../data/moss-languages.data';
import { MossLanguage } from '../types/moss-language.type';

@Injectable({ providedIn: 'root' })
export class MossLanguageService {
  private translocoService = inject(TranslocoService);
  private txLocaleService = inject(TxLocaleService);
  private document = inject(DOCUMENT);
  private storage = injectStorage();

  private readonly language = signal<MossLanguage>(MOSS_DEFAULT_LANGUAGE);
  readonly currentLanguage = this.language.asReadonly();
  readonly languages = MOSS_LANGUAGES;

  constructor() {
    effect(() => {
      const language = toMossLanguage(this.txLocaleService.locale().code);
      if (language && language !== untracked(this.language)) {
        this.applyLanguage(language);
      }
    });
  }

  restoreLanguage(): Promise<void> {
    return this.setLanguage(
      toMossLanguage(this.storage.getItem(MOSS_LANGUAGE_STORAGE_KEY)) ?? MOSS_DEFAULT_LANGUAGE,
    );
  }

  async setLanguage(language: MossLanguage): Promise<void> {
    this.applyLanguage(language);
    await this.txLocaleService.setLocale(language);
  }

  private applyLanguage(language: MossLanguage): void {
    this.language.set(language);
    this.translocoService.setActiveLang(language);
    this.storage.setItem(MOSS_LANGUAGE_STORAGE_KEY, language);
    this.document.documentElement.setAttribute('lang', MOSS_HTML_LANG[language]);
  }
}

function toMossLanguage(value: string | null): MossLanguage | undefined {
  return MOSS_LANGUAGES.find((language) => language === value);
}
