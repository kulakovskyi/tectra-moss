import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';
import { TxThemeMode, TxThemeService } from '@tectra-ng/core/config';
import { isSameValue, injectStorage } from '@tectra-ng/utils/filter-state';
import {
  MOSS_DARK_SCHEME_QUERY,
  MOSS_DEFAULT_RIPPLE,
  MOSS_DEFAULT_THEME,
  MOSS_PALETTE_STORAGE_KEY,
  MOSS_THEME_STORAGE_KEY,
} from '../data/moss-theme.data';
import { createMossPreset } from '../functions/create-moss-preset';
import { readMossPalette } from '../functions/read-moss-palette';
import { MossStoredPalette } from '../types/moss-stored-palette.interface';
import { MossThemeChoice } from '../types/moss-theme-choice.interface';

@Injectable({ providedIn: 'root' })
export class MossThemeService {
  private txThemeService = inject(TxThemeService);
  private document = inject(DOCUMENT);
  private storage = injectStorage();
  private lastMode: TxThemeMode | null = null;

  readonly theme = signal<MossThemeChoice>(MOSS_DEFAULT_THEME);
  readonly ripple = this.txThemeService.ripple;

  constructor() {
    effect(() => {
      const mode = this.txThemeService.mode();
      if (this.lastMode && mode !== this.lastMode) {
        this.storage.setItem(MOSS_THEME_STORAGE_KEY, mode);
        this.lastMode = mode;
      }
    });
  }

  restoreTheme(): void {
    this.restoreMode();
    this.restorePalette();
  }

  updateTheme(patch: Partial<MossThemeChoice>): void {
    const next = { ...this.theme(), ...patch };
    if (isSameValue(next, this.theme())) {
      return;
    }
    this.applyTheme(next);
    this.savePalette();
  }

  resetTheme(): void {
    this.applyTheme(MOSS_DEFAULT_THEME);
    this.txThemeService.setRipple(MOSS_DEFAULT_RIPPLE);
    this.storage.removeItem(MOSS_PALETTE_STORAGE_KEY);
  }

  setRipple(enabled: boolean): void {
    this.txThemeService.setRipple(enabled);
    this.savePalette();
  }

  private restoreMode(): void {
    const mode = this.storedMode() ?? this.systemMode();
    this.txThemeService.setMode(mode);
    this.lastMode = mode;
  }

  private restorePalette(): void {
    const { ripple, ...choice } = readMossPalette(this.storage.getItem(MOSS_PALETTE_STORAGE_KEY));
    const next: MossThemeChoice = {
      style: choice.style ?? MOSS_DEFAULT_THEME.style,
      primary: choice.primary ?? MOSS_DEFAULT_THEME.primary,
      surface: choice.surface ?? MOSS_DEFAULT_THEME.surface,
    };
    if (!isSameValue(next, this.theme())) {
      this.applyTheme(next);
    }
    if (ripple !== undefined) {
      this.txThemeService.setRipple(ripple);
    }
  }

  private applyTheme(choice: MossThemeChoice): void {
    this.theme.set(choice);
    this.txThemeService.applyPreset(createMossPreset(choice));
  }

  private savePalette(): void {
    const palette: MossStoredPalette = { ...this.theme(), ripple: this.ripple() };
    this.storage.setItem(MOSS_PALETTE_STORAGE_KEY, JSON.stringify(palette));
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
