import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxThemeConfigurator } from '@tectra-ng/blocks/theme-configurator';
import { TxButton } from '@tectra-ng/ui/button';
import { TxPopover, TxPopoverFooter, TxPopoverTrigger } from '@tectra-ng/ui/popover';
import { MOSS_STYLES, MossThemeService } from '@moss-pages/shared/theme';
import { AUTH_SCOPE } from '../../data/auth-scope.data';
import { THEME_PRIMARY_CHOICES, THEME_SURFACE_CHOICES } from '../../data/theme-palette.data';
import { TOP_BAR_ICON_BUTTON_DT } from '../../data/top-bar.data';

@Component({
  selector: 'moss-auth-theme-palette',
  imports: [
    TranslocoDirective,
    TxThemeConfigurator,
    TxButton,
    TxPopover,
    TxPopoverFooter,
    TxPopoverTrigger,
  ],
  templateUrl: './auth-theme-palette.component.html',
  styleUrl: './auth-theme-palette.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthThemePaletteComponent {
  private mossThemeService = inject(MossThemeService);

  private paletteTexts = translateObjectSignal('palette', {}, AUTH_SCOPE);

  protected readonly buttonDt = TOP_BAR_ICON_BUTTON_DT;
  protected readonly styles = computed(() => {
    const texts = this.paletteTexts()?.['styles'];
    return MOSS_STYLES.map((style) => ({ ...style, label: texts?.[style.name] ?? style.label }));
  });
  protected readonly primaries = computed(() => {
    const texts = this.paletteTexts()?.['primaries'];
    return THEME_PRIMARY_CHOICES.map((choice) => ({
      ...choice,
      label: texts?.[choice.value] ?? choice.label,
    }));
  });
  protected readonly surfaces = computed(() => {
    const texts = this.paletteTexts()?.['surfaces'];
    return THEME_SURFACE_CHOICES.map((choice) => ({
      ...choice,
      label: texts?.[choice.value] ?? choice.label,
    }));
  });

  resetTheme(): void {
    this.mossThemeService.resetTheme();
  }
}
