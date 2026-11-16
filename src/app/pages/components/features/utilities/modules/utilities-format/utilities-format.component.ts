import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { translateObjectSignal, TranslocoDirective } from '@jsverse/transloco';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { TxButton } from '@tectra-ng/ui/button';
import { TxField } from '@tectra-ng/ui/field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxInputNumber } from '@tectra-ng/ui/input-number';
import { TxTabs, TxTabValue } from '@tectra-ng/ui/tabs';
import { TxTag } from '@tectra-ng/ui/tag';
import { TxToggleSwitch } from '@tectra-ng/ui/toggle-switch';
import { TxClock } from '@tectra-ng/utils/clock';
import { TxCurrencySymbolPipe } from '@tectra-ng/utils/currency';
import { MS_IN_MINUTE, TX_DATE_FORMATS, TxDatePipe } from '@tectra-ng/utils/date';
import { TxFileSizePipe } from '@tectra-ng/utils/file';
import { TxFilterByPipe, TxSearchPipe } from '@tectra-ng/utils/filter';
import {
  buildHttpParams,
  TxHttpStatusLabelPipe,
  TxHttpStatusTonePipe,
} from '@tectra-ng/utils/http';
import { TxNumberPipe } from '@tectra-ng/utils/number';
import { TxPluralFormPipe, TxPluralForms, TxPluralPipe } from '@tectra-ng/utils/plural';
import { pickRandom, shuffle } from '@tectra-ng/utils/random';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import {
  slugify,
  transliterate,
  TxCapitalizePipe,
  TxHttpPrefixPipe,
  TxTruncatePipe,
} from '@tectra-ng/utils/text';
import {
  UTILITIES_COMPANIES,
  UTILITIES_CURRENCIES,
  UTILITIES_CURRENCY_DISPLAYS,
  UTILITIES_DATE_SAMPLES,
  UTILITIES_DEFAULT_LINK,
  UTILITIES_FILE_SIZES,
  UTILITIES_HTTP_QUERY,
  UTILITIES_HTTP_STATUSES,
  UTILITIES_NUMBER_SAMPLES,
  UTILITIES_PEOPLE,
  UTILITIES_PERCENT,
  UTILITIES_REGIONS,
  UTILITIES_RELATIVE_OFFSETS,
  UTILITIES_SAMPLE_DATE,
  UTILITIES_TRUNCATE_LIMIT,
} from '../../data/gallery-utilities.data';
import { GALLERY_UTILITIES_SCOPE } from '../../data/gallery-utilities-scope.data';
import { pickOption } from '../../functions/pick-option';
import { tabItems } from '../../functions/tab-items';

@Component({
  selector: 'moss-utilities-format',
  imports: [
    FormsModule,
    TranslocoDirective,
    GallerySectionComponent,
    TxButton,
    TxCapitalizePipe,
    TxCurrencySymbolPipe,
    TxDatePipe,
    TxField,
    TxFileSizePipe,
    TxFilterByPipe,
    TxHttpPrefixPipe,
    TxHttpStatusLabelPipe,
    TxHttpStatusTonePipe,
    TxInput,
    TxInputNumber,
    TxNumberPipe,
    TxPluralFormPipe,
    TxPluralPipe,
    TxRelativeTimePipe,
    TxSearchPipe,
    TxTabs,
    TxTag,
    TxToggleSwitch,
    TxTruncatePipe,
  ],
  templateUrl: './utilities-format.component.html',
  styleUrl: './utilities-format.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UtilitiesFormatComponent {
  private txClock = inject(TxClock);

  private texts = translateObjectSignal('format', {}, GALLERY_UTILITIES_SCOPE);

  protected readonly sampleDate = UTILITIES_SAMPLE_DATE;
  protected readonly dateTimeFormat = TX_DATE_FORMATS.dateTime;
  protected readonly dateSamples = UTILITIES_DATE_SAMPLES;
  protected readonly numberSamples = UTILITIES_NUMBER_SAMPLES;
  protected readonly percent = UTILITIES_PERCENT;
  protected readonly fileSizes = UTILITIES_FILE_SIZES;
  protected readonly currencies = UTILITIES_CURRENCIES;
  protected readonly currencyDisplays = UTILITIES_CURRENCY_DISPLAYS;
  protected readonly truncateLimit = UTILITIES_TRUNCATE_LIMIT;
  protected readonly statuses = UTILITIES_HTTP_STATUSES;
  protected readonly companies = UTILITIES_COMPANIES;
  protected readonly now = this.txClock.now;

  protected readonly shortStyle = signal(false);
  protected readonly amount = signal(1_284_530.75);
  protected readonly binary = signal(false);
  protected readonly count = signal(3);
  protected readonly text = linkedSignal(() => this.texts()['text']?.['sample'] ?? '');
  protected readonly link = signal(UTILITIES_DEFAULT_LINK);
  protected readonly picked = signal<string | null>(null);
  protected readonly order = signal(UTILITIES_PEOPLE);
  protected readonly search = signal('');
  protected readonly region = signal('all');

  protected readonly relativeDates = computed(() => {
    const now = Math.floor(this.now() / MS_IN_MINUTE) * MS_IN_MINUTE;
    return UTILITIES_RELATIVE_OFFSETS.map((offset) => now + offset);
  });
  protected readonly relativeOptions = computed(() => ({
    style: this.shortStyle() ? ('short' as const) : ('long' as const),
  }));
  protected readonly fileSizeOptions = computed(() => ({
    base: this.binary() ? (1024 as const) : (1000 as const),
  }));
  protected readonly share = computed(() => this.count() / 12);
  protected readonly pluralForms = computed<TxPluralForms>(
    () => this.texts()['plural']?.['forms'] ?? {},
  );
  protected readonly slug = computed(() => slugify(this.text()));
  protected readonly latin = computed(() => transliterate(this.text()));
  protected readonly regionTabs = computed(() =>
    tabItems(UTILITIES_REGIONS, this.texts()['filter']?.['regions']),
  );
  protected readonly regionFilter = computed(() =>
    this.region() === 'all' ? null : this.region(),
  );
  protected readonly queryString = buildHttpParams(UTILITIES_HTTP_QUERY).toString();

  pickPerson(): void {
    this.picked.set(pickRandom(UTILITIES_PEOPLE));
  }

  shufflePeople(): void {
    this.order.update((people) => shuffle(people));
  }

  changeRegion(value: TxTabValue | undefined): void {
    const region = pickOption(UTILITIES_REGIONS, value);
    if (region) {
      this.region.set(region);
    }
  }
}
