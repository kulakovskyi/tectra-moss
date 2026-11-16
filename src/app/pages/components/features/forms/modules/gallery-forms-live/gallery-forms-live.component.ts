import { ChangeDetectionStrategy, Component, computed, output } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCheckbox } from '@tectra-ng/ui/checkbox';
import { TxDatePicker } from '@tectra-ng/ui/datepicker';
import { TxField } from '@tectra-ng/ui/field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxInputNumber } from '@tectra-ng/ui/input-number';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxSelect } from '@tectra-ng/ui/select';
import { TxTextarea, TxTextareaCounter } from '@tectra-ng/ui/textarea';
import { TX_DATE_STYLES, TxDatePipe } from '@tectra-ng/utils/date';
import { TxScrollToInvalid } from '@tectra-ng/utils/form-validation';
import { TxValidators } from '@tectra-ng/utils/validators';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { GALLERY_FORMS_ROLES } from '../../data/gallery-forms.data';
import { GALLERY_FORMS_SCOPE } from '../../data/gallery-forms-scope.data';
import { toGalleryFormsOptions } from '../../functions/to-gallery-forms-options';
import { GalleryFormsInviteControls } from '../../types/gallery-forms.interface';

@Component({
  selector: 'moss-gallery-forms-live',
  imports: [
    ReactiveFormsModule,
    TranslocoDirective,
    TxAvatar,
    TxButton,
    TxCheckbox,
    TxDatePicker,
    TxDatePipe,
    TxField,
    TxInput,
    TxInputNumber,
    TxPill,
    TxSelect,
    TxTextarea,
    TxTextareaCounter,
    TxScrollToInvalid,
    GallerySectionComponent,
  ],
  templateUrl: './gallery-forms-live.component.html',
  styleUrl: './gallery-forms-live.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryFormsLiveComponent {
  private optionTexts = translateObjectSignal('options', {}, GALLERY_FORMS_SCOPE);

  readonly invited = output<string>();

  protected readonly TX_DATE_STYLES = TX_DATE_STYLES;

  readonly form = new FormGroup<GalleryFormsInviteControls>({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(80)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    role: new FormControl<string | null>(null, { validators: [Validators.required] }),
    startDate: new FormControl<Date | null>(null, {
      validators: [Validators.required, TxValidators.futureDate()],
    }),
    seats: new FormControl<number | null>(1, {
      validators: [Validators.required, Validators.min(1)],
    }),
    note: new FormControl('', { nonNullable: true, validators: [Validators.maxLength(200)] }),
    terms: new FormControl(false, { nonNullable: true, validators: [Validators.requiredTrue] }),
  });

  private readonly formValue = toSignal(this.form.valueChanges, {
    initialValue: this.form.getRawValue(),
  });

  protected readonly roleOptions = computed(() =>
    toGalleryFormsOptions(GALLERY_FORMS_ROLES, this.optionTexts()?.['roles']),
  );
  protected readonly previewName = computed(() => this.formValue().name?.trim() ?? '');
  protected readonly previewEmail = computed(() => this.formValue().email?.trim() ?? '');
  protected readonly previewRole = computed(() => this.formValue().role ?? null);
  protected readonly previewStart = computed(() => this.formValue().startDate ?? null);

  sendInvite(): void {
    this.invited.emit(this.form.getRawValue().name.trim());
    this.resetInvite();
  }

  resetInvite(): void {
    this.form.reset();
  }
}
