import { MossThemeChoice } from './moss-theme-choice.interface';

export interface MossStoredPalette extends Partial<MossThemeChoice> {
  ripple?: boolean;
}
