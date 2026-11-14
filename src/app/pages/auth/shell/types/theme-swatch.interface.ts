import { TectraDeepPartial, TectraRadioButtonTokens } from '@tectra-ng/themes';

export interface ThemeSwatch<T extends string> {
  value: T;
  dt: TectraDeepPartial<TectraRadioButtonTokens>;
}
