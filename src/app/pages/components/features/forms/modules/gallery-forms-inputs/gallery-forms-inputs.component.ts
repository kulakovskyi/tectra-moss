import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import { TxField } from '@tectra-ng/ui/field';
import { TxIconField, TxInputCopy } from '@tectra-ng/ui/icon-field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxInputMask } from '@tectra-ng/ui/input-mask';
import { TxInputNumber } from '@tectra-ng/ui/input-number';
import { TxInputOtp } from '@tectra-ng/ui/input-otp';
import { TxInputGroup } from '@tectra-ng/ui/input-group';
import { TxKeyFilter } from '@tectra-ng/ui/key-filter';
import { TxPassword, TxPasswordStrength } from '@tectra-ng/ui/password';
import { TxPasswordGenerate } from '@tectra-ng/ui/password-generator';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxTextarea, TxTextareaCounter } from '@tectra-ng/ui/textarea';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import {
  GALLERY_FORMS_KEY_FILTERS,
  GALLERY_FORMS_STRENGTH_TONES,
} from '../../data/gallery-forms.data';

@Component({
  selector: 'moss-gallery-forms-inputs',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    TranslocoDirective,
    TxButton,
    TxField,
    TxIconField,
    TxInputCopy,
    TxInput,
    TxInputGroup,
    TxInputMask,
    TxInputNumber,
    TxInputOtp,
    TxKeyFilter,
    TxPassword,
    TxPasswordGenerate,
    TxPill,
    TxTextarea,
    TxTextareaCounter,
    GallerySectionComponent,
  ],
  templateUrl: './gallery-forms-inputs.component.html',
  styleUrl: './gallery-forms-inputs.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryFormsInputsComponent {
  protected readonly keyFilters = GALLERY_FORMS_KEY_FILTERS;
  protected readonly strengthTones = GALLERY_FORMS_STRENGTH_TONES;

  protected readonly company = signal('Acme Corp');
  protected readonly note = signal('');
  protected readonly strength = signal<TxPasswordStrength | null>(null);
  protected readonly token = new FormControl('', { nonNullable: true });
  protected readonly seats = signal<number | null>(12);
  protected readonly budget = signal<number | null>(48_500);
  protected readonly discount = signal<number | null>(15);
  protected readonly weight = signal<number | null>(2.75);
  protected readonly phone = signal('');
  protected readonly card = signal('');
  protected readonly code = signal('');
  protected readonly isCodeComplete = signal(false);

  changeCode(code: string): void {
    this.code.set(code);
    this.isCodeComplete.set(false);
  }
}
