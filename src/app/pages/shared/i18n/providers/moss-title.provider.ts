import { Provider, inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { TX_TITLE_CONFIG, provideTxTitle } from '@tectra-ng/utils/title';
import { TITLES_SCOPE } from '../data/titles-scope.data';

export function provideMossTitle(): Provider[] {
  return [
    ...provideTxTitle({ appName: 'Moss' }),
    {
      provide: TX_TITLE_CONFIG,
      useFactory: () => {
        const translocoService = inject(TranslocoService);
        return {
          appName: 'Moss',
          translate: (page: string) => translocoService.selectTranslate(page, {}, TITLES_SCOPE),
        };
      },
    },
  ];
}
