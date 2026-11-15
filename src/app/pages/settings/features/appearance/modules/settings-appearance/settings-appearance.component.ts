import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxSwitchLanguage } from '@tectra-ng/blocks/switch-language';
import { TxSwitchTheme } from '@tectra-ng/blocks/switch-theme';
import { TxThemeConfigurator } from '@tectra-ng/blocks/theme-configurator';
import { TxThemeService } from '@tectra-ng/core/config';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxRadioButton, TxRadioGroup } from '@tectra-ng/ui/radio-button';
import { AppearanceDensity } from '@moss-api/settings';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { MossLanguage, MossLanguageService } from '@moss-pages/shared/i18n';
import { MOSS_STYLES, MossThemeService } from '@moss-pages/shared/theme';
import {
  APPEARANCE_DENSITIES,
  APPEARANCE_PRIMARY_CHOICES,
  APPEARANCE_SURFACE_CHOICES,
} from '../../data/settings-appearance.data';
import { SETTINGS_APPEARANCE_SCOPE } from '../../data/settings-appearance-scope.data';
import { provideSettingsAppearanceScope } from '../../providers/transloco.provider';
import { SettingsAppearanceService } from '../../services/settings-appearance.service';
import { AppearanceDensityPreviewComponent } from '../appearance-density-preview/appearance-density-preview.component';
import { AppearanceSkeletonComponent } from '../appearance-skeleton/appearance-skeleton.component';

@Component({
  selector: 'moss-settings-appearance',
  imports: [
    FormsModule,
    TranslocoDirective,
    TxPageHeader,
    TxSwitchLanguage,
    TxSwitchTheme,
    TxThemeConfigurator,
    TxButton,
    TxCard,
    TxMessage,
    TxMessageActions,
    TxRadioButton,
    TxRadioGroup,
    ErrorMessagePipe,
    AppearanceDensityPreviewComponent,
    AppearanceSkeletonComponent,
  ],
  providers: [provideSettingsAppearanceScope(), SettingsAppearanceService],
  templateUrl: './settings-appearance.component.html',
  styleUrl: './settings-appearance.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsAppearanceComponent {
  private settingsAppearanceService = inject(SettingsAppearanceService);
  private mossThemeService = inject(MossThemeService);
  private mossLanguageService = inject(MossLanguageService);
  private txThemeService = inject(TxThemeService);
  private destroyRef = inject(DestroyRef);

  private paletteTexts = translateObjectSignal('palette', {}, SETTINGS_APPEARANCE_SCOPE);
  private languageTexts = translateObjectSignal('language', {}, SETTINGS_APPEARANCE_SCOPE);

  protected readonly appearance = this.settingsAppearanceService.appearance;
  protected readonly density = this.settingsAppearanceService.density;
  protected readonly isSavingDensity = this.settingsAppearanceService.isSavingDensity;
  protected readonly densities = APPEARANCE_DENSITIES;
  protected readonly mode = this.txThemeService.mode;
  protected readonly currentLanguage = this.mossLanguageService.currentLanguage;

  protected readonly languageTitle = computed(() => this.languageTexts()?.['title'] ?? '');
  protected readonly languageSubtitle = computed(() => this.languageTexts()?.['subtitle'] ?? '');
  protected readonly languageLabel = computed(() => this.languageTexts()?.['label'] ?? '');
  protected readonly languageName = computed(
    () => this.languageTexts()?.['names']?.[this.currentLanguage()] ?? '',
  );
  protected readonly languageHint = computed(() => this.languageTexts()?.['hint'] ?? '');

  protected readonly styles = computed(() => {
    const texts = this.paletteTexts()?.['styles'];
    return MOSS_STYLES.map((style) => ({ ...style, label: texts?.[style.name] ?? style.label }));
  });
  protected readonly primaries = computed(() => {
    const texts = this.paletteTexts()?.['primaries'];
    return APPEARANCE_PRIMARY_CHOICES.map((choice) => ({
      ...choice,
      label: texts?.[choice.value] ?? choice.label,
    }));
  });
  protected readonly surfaces = computed(() => {
    const texts = this.paletteTexts()?.['surfaces'];
    return APPEARANCE_SURFACE_CHOICES.map((choice) => ({
      ...choice,
      label: texts?.[choice.value] ?? choice.label,
    }));
  });

  changeLanguage(code: string | undefined): void {
    const language = this.mossLanguageService.languages.find((item) => item === code);
    if (language) {
      void this.mossLanguageService.setLanguage(language satisfies MossLanguage);
    }
  }

  resetTheme(): void {
    this.mossThemeService.resetTheme();
  }

  reloadAppearance(): void {
    this.settingsAppearanceService.reloadAppearance();
  }

  changeDensity(density: AppearanceDensity): void {
    this.settingsAppearanceService
      .saveDensity(density)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe();
  }
}
