import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import { TxField } from '@tectra-ng/ui/field';
import { TxFieldset } from '@tectra-ng/ui/fieldset';
import { TxIconField, TxInputClear, TxInputCopy, TxInputIcon } from '@tectra-ng/ui/icon-field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxInputGroup, TxInputGroupAddon } from '@tectra-ng/ui/input-group';
import { TxInputNumber } from '@tectra-ng/ui/input-number';
import { TxKeyFilter } from '@tectra-ng/ui/key-filter';
import { TxFloatLabel, TxIftaLabel, TxLabel } from '@tectra-ng/ui/label';
import { TxSelect } from '@tectra-ng/ui/select';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { GALLERY_FORMS_STAGES } from '../../data/gallery-forms.data';
import { GALLERY_FORMS_SCOPE } from '../../data/gallery-forms-scope.data';
import { toGalleryFormsOptions } from '../../functions/to-gallery-forms-options';

@Component({
  selector: 'moss-gallery-forms-layout',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    TranslocoDirective,
    TxButton,
    TxField,
    TxFieldset,
    TxFloatLabel,
    TxIconField,
    TxIftaLabel,
    TxInput,
    TxInputClear,
    TxInputCopy,
    TxInputGroup,
    TxInputGroupAddon,
    TxInputIcon,
    TxInputNumber,
    TxKeyFilter,
    TxLabel,
    TxSelect,
    GallerySectionComponent,
  ],
  templateUrl: './gallery-forms-layout.component.html',
  styleUrl: './gallery-forms-layout.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryFormsLayoutComponent {
  private optionTexts = translateObjectSignal('options', {}, GALLERY_FORMS_SCOPE);

  protected readonly stageOptions = computed(() =>
    toGalleryFormsOptions(GALLERY_FORMS_STAGES, this.optionTexts()?.['stages']),
  );

  protected readonly search = signal('Northwind');
  protected readonly searched = signal('');
  protected readonly price = signal<number | null>(1_250);
  protected readonly isAddressCollapsed = signal(false);
  protected readonly requiredControl = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required],
  });
  protected readonly emailControl = new FormControl('olivia.acme.com', {
    nonNullable: true,
    validators: [Validators.required, Validators.email],
  });
  protected readonly handleControl = new FormControl('acme-sales', {
    nonNullable: true,
    validators: [Validators.required, Validators.minLength(3)],
  });

  constructor() {
    this.handleControl.markAsTouched();
  }
}
