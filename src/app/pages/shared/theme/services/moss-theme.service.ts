import { DOCUMENT, Injectable, effect, inject } from '@angular/core';
import { TxThemeMode, TxThemeService } from '@tectra-ng/core/config';
import { injectStorage } from '@tectra-ng/utils/filter-state';
import { MOSS_DARK_SCHEME_QUERY, MOSS_THEME_STORAGE_KEY } from '../data/moss-theme.data';

@Injectable({ providedIn: 'root' })
export class MossThemeService {
  private txThemeService = inject(TxThemeService);
  private document = inject(DOCUMENT);
  private storage = injectStorage();
  private lastMode: TxThemeMode | null = null;

  constructor() {
    effect(() => {
      const mode = this.txThemeService.mode();
      if (this.lastMode && mode !== this.lastMode) {
        this.storage.setItem(MOSS_THEME_STORAGE_KEY, mode);
        this.lastMode = mode;
      }
    });
  }

  restoreMode(): void {
    const mode = this.storedMode() ?? this.systemMode();
    this.txThemeService.setMode(mode);
    this.lastMode = mode;
  }

  private storedMode(): TxThemeMode | null {
    const stored = this.storage.getItem(MOSS_THEME_STORAGE_KEY);
    return stored === 'light' || stored === 'dark' ? stored : null;
  }

  private systemMode(): TxThemeMode {
    return this.document.defaultView?.matchMedia?.(MOSS_DARK_SCHEME_QUERY).matches
      ? 'dark'
      : 'light';
  }
}
