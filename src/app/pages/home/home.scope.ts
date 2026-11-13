import { provideTranslocoScope } from '@jsverse/transloco';
import { MossTranslationScope } from '../../core/i18n/moss-language.models';
import { scopeLoader } from '../../core/i18n/scope-loader';

export function provideHomeScope() {
  return provideTranslocoScope({
    scope: MossTranslationScope.Home,
    loader: scopeLoader((language) => import(`./i18n/${language}.json`)),
  });
}
