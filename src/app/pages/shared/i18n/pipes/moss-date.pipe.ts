import { Pipe, PipeTransform, inject } from '@angular/core';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { MOSS_DATE_STYLES } from '../data/moss-formats.data';
import { MossDateStyle } from '../types/moss-date-style.type';

@Pipe({ name: 'mossDate', pure: false })
export class MossDatePipe implements PipeTransform {
  private txLocaleService = inject(TxLocaleService);
  private lastKey = '';
  private lastText = '';

  transform(
    value: string | number | Date | null | undefined,
    style: MossDateStyle = 'date',
  ): string {
    if (value === null || value === undefined || value === '') {
      return '';
    }
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '';
    }
    const locale = this.txLocaleService.locale().intl;
    const key = `${locale}|${style}|${date.getTime()}`;
    if (key !== this.lastKey) {
      this.lastKey = key;
      this.lastText = new Intl.DateTimeFormat(locale, MOSS_DATE_STYLES[style]).format(date);
    }
    return this.lastText;
  }
}
