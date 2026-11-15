import { DOCUMENT, Injectable, inject } from '@angular/core';
import { TxThemeMode, TxThemeService } from '@tectra-ng/core/config';
import { injectStorage } from '@tectra-ng/utils/filter-state';
import {
  MOSS_DARK_SCHEME_QUERY,
  MOSS_DEFAULT_RIPPLE,
  MOSS_DEFAULT_THEME,
  MOSS_THEME_STORAGE_KEY,
} from '../data/moss-theme.data';

@Injectable({ providedIn: 'root' })
export class MossThemeService {
  private txThemeService = inject(TxThemeService);
  private document = inject(DOCUMENT);
  private storage = injectStorage();

  restoreSystemMode(): void {
    if (!this.storage.getItem(MOSS_THEME_STORAGE_KEY)) {
      this.txThemeService.setMode(this.systemMode());
    }
  }

  resetTheme(): void {
    this.txThemeService.updateTheme(MOSS_DEFAULT_THEME);
    this.txThemeService.setRipple(MOSS_DEFAULT_RIPPLE);
  }

  private systemMode(): TxThemeMode {
    return this.document.defaultView?.matchMedia?.(MOSS_DARK_SCHEME_QUERY).matches
      ? 'dark'
      : 'light';
  }
}
