import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { ACCENT_PALETTES } from '@tectra-ng/tokens';
import { TxColorPicker } from '@tectra-ng/ui/color-picker';
import { TxColorSwatchOption, TxColorSwatches } from '@tectra-ng/ui/color-swatches';
import { TxDatePicker } from '@tectra-ng/ui/datepicker';
import { TxField } from '@tectra-ng/ui/field';
import { TxFileUpload } from '@tectra-ng/ui/file-upload';
import { TxKnob } from '@tectra-ng/ui/knob';
import { TxRating } from '@tectra-ng/ui/rating';
import { TxSlider, TxSliderMark } from '@tectra-ng/ui/slider';
import { TX_DATE_STYLES, TxDatePipe } from '@tectra-ng/utils/date';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import {
  GALLERY_FORMS_DEAL_RANGE,
  GALLERY_FORMS_KNOB_MAX,
  GALLERY_FORMS_PICKER_PRESETS,
  GALLERY_FORMS_PLANS,
  GALLERY_FORMS_SWATCHES,
  GALLERY_FORMS_UPLOAD_MAX_BYTES,
} from '../../data/gallery-forms.data';
import { GALLERY_FORMS_SCOPE } from '../../data/gallery-forms-scope.data';

@Component({
  selector: 'moss-gallery-forms-pickers',
  imports: [
    FormsModule,
    TranslocoDirective,
    TxColorPicker,
    TxColorSwatches,
    TxDatePicker,
    TxDatePipe,
    TxField,
    TxFileUpload,
    TxKnob,
    TxRating,
    TxSlider,
    GallerySectionComponent,
  ],
  templateUrl: './gallery-forms-pickers.component.html',
  styleUrl: './gallery-forms-pickers.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryFormsPickersComponent {
  private optionTexts = translateObjectSignal('options', {}, GALLERY_FORMS_SCOPE);

  protected readonly TX_DATE_STYLES = TX_DATE_STYLES;
  protected readonly dealRange = GALLERY_FORMS_DEAL_RANGE;
  protected readonly knobMax = GALLERY_FORMS_KNOB_MAX;
  protected readonly uploadMaxBytes = GALLERY_FORMS_UPLOAD_MAX_BYTES;
  protected readonly pickerPresets = GALLERY_FORMS_PICKER_PRESETS.map(
    (accent) => ACCENT_PALETTES[accent][500],
  );

  protected readonly planMarks = computed<TxSliderMark[]>(() =>
    GALLERY_FORMS_PLANS.map((plan, index) => ({
      value: index + 1,
      label: this.optionTexts()?.['plans']?.[plan] ?? plan,
    })),
  );
  protected readonly swatches = computed<TxColorSwatchOption[]>(() =>
    GALLERY_FORMS_SWATCHES.map((accent) => ({
      value: accent,
      color: ACCENT_PALETTES[accent][500],
      label: this.optionTexts()?.['colors']?.[accent] ?? accent,
    })),
  );

  protected readonly closeDate = signal<Date | null>(new Date());
  protected readonly period = signal<(Date | null)[] | null>(null);
  protected readonly meeting = signal<Date | null>(null);
  protected readonly reminder = signal<Date | null>(null);
  protected readonly month = signal<Date | null>(null);
  protected readonly inlineDate = signal<Date | null>(new Date());
  protected readonly discount = signal(20);
  protected readonly dealSize = signal<number[]>([20_000, 60_000]);
  protected readonly plan = signal(2);
  protected readonly volume = signal(40);
  protected readonly quota = signal(128);
  protected readonly progress = signal(72);
  protected readonly score = signal<number | null>(4);
  protected readonly halfScore = signal<number | null>(3.5);
  protected readonly brandColor = signal<string | null>(ACCENT_PALETTES.emerald[600]);
  protected readonly inlineColor = signal<string | null>(ACCENT_PALETTES.sky[500]);
  protected readonly labelColor = signal<string>('emerald');
  protected readonly attachment = signal<File | null>(null);
}
