import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TectraPrimary, TectraSurface } from '@tectra-ng/tokens';
import { TxButton } from '@tectra-ng/ui/button';
import { TxPopover, TxPopoverTrigger } from '@tectra-ng/ui/popover';
import { TxRadioButton, TxRadioGroup } from '@tectra-ng/ui/radio-button';
import { TxTabItem, TxTabValue, TxTabs } from '@tectra-ng/ui/tabs';
import { TxToggleSwitch } from '@tectra-ng/ui/toggle-switch';
import { MOSS_STYLES, MossThemeService } from '@moss-pages/shared/theme';
import { AUTH_SCOPE } from '../../data/auth-scope.data';
import {
  PRIMARY_SWATCHES,
  SURFACE_SWATCHES,
  THEME_PALETTE_SWATCHES_PT,
  THEME_SWATCH_PT,
} from '../../data/theme-palette.data';
import { TOP_BAR_ICON_BUTTON_DT, TOP_BAR_POPOVER_DT } from '../../data/top-bar.data';

@Component({
  selector: 'moss-auth-theme-palette',
  imports: [
    ReactiveFormsModule,
    TranslocoDirective,
    TxButton,
    TxPopover,
    TxPopoverTrigger,
    TxRadioButton,
    TxRadioGroup,
    TxTabs,
    TxToggleSwitch,
  ],
  templateUrl: './auth-theme-palette.component.html',
  styleUrl: './auth-theme-palette.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthThemePaletteComponent {
  private mossThemeService = inject(MossThemeService);

  private styleTexts = translateObjectSignal('palette.styles', {}, AUTH_SCOPE);

  protected readonly popoverDt = TOP_BAR_POPOVER_DT;
  protected readonly buttonDt = TOP_BAR_ICON_BUTTON_DT;
  protected readonly primarySwatches = PRIMARY_SWATCHES;
  protected readonly surfaceSwatches = SURFACE_SWATCHES;
  protected readonly swatchesPt = THEME_PALETTE_SWATCHES_PT;
  protected readonly swatchPt = THEME_SWATCH_PT;
  protected readonly theme = this.mossThemeService.theme;
  protected readonly styleTabs = computed<TxTabItem[]>(() => {
    const texts = this.styleTexts();
    return MOSS_STYLES.map((style) => ({ value: style, label: texts?.[style] ?? '' }));
  });
  protected readonly primaryControl = new FormControl<TectraPrimary>(
    this.mossThemeService.theme().primary,
    { nonNullable: true },
  );
  protected readonly surfaceControl = new FormControl<TectraSurface>(
    this.mossThemeService.theme().surface,
    { nonNullable: true },
  );
  protected readonly rippleControl = new FormControl<boolean>(this.mossThemeService.ripple(), {
    nonNullable: true,
  });

  selectPrimary(): void {
    this.mossThemeService.updateTheme({ primary: this.primaryControl.value });
  }

  selectSurface(): void {
    this.mossThemeService.updateTheme({ surface: this.surfaceControl.value });
  }

  selectStyle(value: TxTabValue | undefined): void {
    const style = MOSS_STYLES.find((name) => name === value);
    if (style) {
      this.mossThemeService.updateTheme({ style });
    }
  }

  changeRipple(): void {
    this.mossThemeService.setRipple(this.rippleControl.value);
  }

  resetTheme(): void {
    this.mossThemeService.resetTheme();
    const { primary, surface } = this.mossThemeService.theme();
    this.primaryControl.setValue(primary);
    this.surfaceControl.setValue(surface);
    this.rippleControl.setValue(this.mossThemeService.ripple());
  }
}
