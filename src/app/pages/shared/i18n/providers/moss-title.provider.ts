import { Provider, inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { TX_TITLE_CONFIG, provideTxTitle } from '@tectra-ng/utils/title';
import { map } from 'rxjs';
import { TITLES_PROBE_KEY, TITLES_SCOPE } from '../data/titles-scope.data';
import { MossTranslationScope } from '../types/moss-translation-scope.enum';

export function provideMossTitle(): Provider[] {
  return [
    ...provideTxTitle({ appName: 'Moss' }),
    {
      provide: TX_TITLE_CONFIG,
      useFactory: () => {
        const translocoService = inject(TranslocoService);
        return {
          appName: 'Moss',
          translate: (page: string) =>
            translocoService.selectTranslate(TITLES_PROBE_KEY, {}, TITLES_SCOPE).pipe(
              map(() => {
                const key = `${MossTranslationScope.Titles}.${page}`;
                const translation = translocoService.getTranslation(
                  translocoService.getActiveLang(),
                );
                const text = translation[key];
                return typeof text === 'string' ? text : page;
              }),
            ),
        };
      },
    },
  ];
}
