import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { translateObjectSignal, TranslocoDirective } from '@jsverse/transloco';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCheckbox } from '@tectra-ng/ui/checkbox';
import { TxField } from '@tectra-ng/ui/field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxMessage } from '@tectra-ng/ui/message';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxTabs, TxTabValue } from '@tectra-ng/ui/tabs';
import { TxTag } from '@tectra-ng/ui/tag';
import { txFilterState } from '@tectra-ng/utils/filter-state';
import { trackFormChanges } from '@tectra-ng/utils/form-changes';
import { TxScrollToInvalid } from '@tectra-ng/utils/form-validation';
import { TxSelection } from '@tectra-ng/utils/selection';
import { TxValidators } from '@tectra-ng/utils/validators';
import {
  UTILITIES_CURRENCY,
  UTILITIES_FILTERS_KEY,
  UTILITIES_INITIAL_FILTERS,
  UTILITIES_INVOICES,
  UTILITIES_STATUSES,
  UTILITIES_TAKEN_DOMAINS,
} from '../../data/gallery-utilities.data';
import { GALLERY_UTILITIES_SCOPE } from '../../data/gallery-utilities-scope.data';
import { pickOption } from '../../functions/pick-option';
import { tabItems } from '../../functions/tab-items';
import { GalleryDomainForm } from '../../types/gallery-domain-form.interface';
import { GalleryInvoice } from '../../types/gallery-invoice.interface';
import { GalleryProfileForm } from '../../types/gallery-profile-form.interface';
import { GallerySubmitResult } from '../../types/gallery-submit-result.type';

@Component({
  selector: 'moss-utilities-forms',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    TranslocoDirective,
    GallerySectionComponent,
    TxAmount,
    TxButton,
    TxCheckbox,
    TxField,
    TxInput,
    TxMessage,
    TxPill,
    TxScrollToInvalid,
    TxTabs,
    TxTag,
  ],
  templateUrl: './utilities-forms.component.html',
  styleUrl: './utilities-forms.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UtilitiesFormsComponent {
  private texts = translateObjectSignal('forms', {}, GALLERY_UTILITIES_SCOPE);

  protected readonly currency = UTILITIES_CURRENCY;
  protected readonly filters = txFilterState({
    key: UTILITIES_FILTERS_KEY,
    initial: UTILITIES_INITIAL_FILTERS,
    url: true,
  });
  protected readonly statusTabs = computed(() =>
    tabItems(UTILITIES_STATUSES, this.texts()['filterState']?.['statuses']),
  );
  protected readonly changedFilters = computed(() => this.filters.changed().join(', '));

  protected readonly profile = new FormGroup<GalleryProfileForm>({
    name: new FormControl('Olivia Hart', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('olivia@example.com', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
  });
  protected readonly profileChanges = trackFormChanges(this.profile);
  protected readonly profileSaved = signal(false);

  protected readonly domainForm = new FormGroup<GalleryDomainForm>({
    domain: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        TxValidators.domain(),
        TxValidators.duplicate(UTILITIES_TAKEN_DOMAINS),
      ],
    }),
    website: new FormControl('', {
      nonNullable: true,
      validators: [TxValidators.url({ https: true })],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, TxValidators.strongPassword()],
    }),
    price: new FormControl('', { nonNullable: true, validators: [TxValidators.price()] }),
  });
  protected readonly submitResult = signal<GallerySubmitResult>(null);

  protected readonly selection = new TxSelection<GalleryInvoice>((invoice) => invoice.id);
  protected readonly invoices = computed(() =>
    UTILITIES_INVOICES.map((invoice) => ({
      ...invoice,
      selected: this.selection.selectedIds().has(invoice.id),
    })),
  );
  protected readonly allSelected = computed(
    () => this.selection.count() === UTILITIES_INVOICES.length,
  );
  protected readonly someSelected = computed(
    () => this.selection.count() > 0 && !this.allSelected(),
  );
  protected readonly selectedTotal = computed(() =>
    this.invoices()
      .filter((invoice) => invoice.selected)
      .reduce((sum, invoice) => sum + invoice.amount, 0),
  );

  changeStatus(value: TxTabValue | undefined): void {
    const status = pickOption(UTILITIES_STATUSES, value);
    if (status) {
      this.filters.patch({ status });
    }
  }

  changeSearch(search: string): void {
    this.filters.patch({ search });
  }

  resetFilters(): void {
    this.filters.reset();
  }

  saveProfile(): void {
    this.profileChanges.commit();
    this.profileSaved.set(true);
  }

  revertProfile(): void {
    this.profileChanges.revert();
    this.profileSaved.set(false);
  }

  toggleInvoice(id: string, checked: boolean): void {
    this.selection.toggleOne(id, checked);
  }

  toggleAllInvoices(checked: boolean): void {
    this.selection.toggleAll(UTILITIES_INVOICES, checked);
  }
}
