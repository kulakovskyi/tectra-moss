import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import {
  TxFilterField,
  TxFiltersPanel,
  TxFiltersReset,
  TxHasFilterValuePipe,
} from '@tectra-ng/blocks/filters-panel';
import { TxButton } from '@tectra-ng/ui/button';
import { TxInput } from '@tectra-ng/ui/input';
import { TxLabel } from '@tectra-ng/ui/label';
import { TxMultiselect } from '@tectra-ng/ui/multiselect';
import { TxSelect } from '@tectra-ng/ui/select';
import { TxTooltip } from '@tectra-ng/ui/tooltip';
import { TxDebounceInput } from '@tectra-ng/utils/debounce-input';
import { ContactStatus } from '@moss-api/contacts';
import { ContactsService } from '@moss-pages/contacts/shared/contacts-state';
import { CONTACT_STATUSES } from '@moss-pages/contacts/shared/contact-status';
import { CONTACTS_LIST_SCOPE } from '../../data/contacts-list-scope.data';
import { ContactsFilterOption } from '../../types/contacts-filter-option.interface';

@Component({
  selector: 'moss-contacts-filters',
  imports: [
    FormsModule,
    TranslocoDirective,
    TxFiltersPanel,
    TxFilterField,
    TxFiltersReset,
    TxHasFilterValuePipe,
    TxButton,
    TxInput,
    TxLabel,
    TxMultiselect,
    TxSelect,
    TxTooltip,
    TxDebounceInput,
  ],
  templateUrl: './contacts-filters.component.html',
  styleUrl: './contacts-filters.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactsFiltersComponent {
  private contactsService = inject(ContactsService);
  private statusTexts = translateObjectSignal('status', {}, CONTACTS_LIST_SCOPE);

  protected readonly filters = this.contactsService.filters;
  protected readonly isFiltering = this.contactsService.isFiltering;
  protected readonly statusOptions = computed<ContactsFilterOption[]>(() => {
    const texts = this.statusTexts();
    return CONTACT_STATUSES.map((status) => ({ label: texts?.[status] ?? '', value: status }));
  });
  protected readonly ownerOptions = computed<ContactsFilterOption[]>(() =>
    (this.contactsService.owners.hasValue() ? this.contactsService.owners.value() : []).map(
      (owner) => ({ label: owner.name, value: owner.id }),
    ),
  );

  changeSearch(search: string): void {
    this.contactsService.updateFilters({ search: search.trim() });
  }

  changeStatus(status: ContactStatus[] | null): void {
    this.contactsService.updateFilters({ status: status ?? [] });
  }

  changeOwner(ownerId: string | null): void {
    this.contactsService.updateFilters({ ownerId });
  }

  resetFilters(): void {
    this.contactsService.resetFilters();
  }
}
