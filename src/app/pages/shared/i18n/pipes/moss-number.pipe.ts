import { Pipe, PipeTransform, inject } from '@angular/core';
import { TxLocaleService } from '@tectra-ng/core/i18n';

@Pipe({ name: 'mossNumber', pure: false })
export class MossNumberPipe implements PipeTransform {
  private txLocaleService = inject(TxLocaleService);
  private lastKey = '';
  private lastText = '';

  transform(value: number | null | undefined): string {
    if (value === null || value === undefined || Number.isNaN(value)) {
      return '';
    }
    const locale = this.txLocaleService.locale().intl;
    const key = `${locale}|${value}`;
    if (key !== this.lastKey) {
      this.lastKey = key;
      this.lastText = new Intl.NumberFormat(locale).format(value);
    }
    return this.lastText;
  }
}
