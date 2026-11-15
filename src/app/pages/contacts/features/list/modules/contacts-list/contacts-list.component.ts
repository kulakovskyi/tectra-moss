import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { TranslocoDirective, TranslocoService, translateObjectSignal } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxButton } from '@tectra-ng/ui/button';
import { TxConfirmService } from '@tectra-ng/ui/confirm';
import { TxHighlightText } from '@tectra-ng/ui/highlight-text';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import {
  TxTable,
  TxTableAction,
  TxTableActions,
  TxTableActionsTemplate,
  TxTableCell,
  TxTableColumn,
  TxTableEmpty,
  TxTableLazyLoadEvent,
} from '@tectra-ng/ui/table';
import { TxTooltip } from '@tectra-ng/ui/tooltip';
import { TxExport, TxExportField } from '@tectra-ng/ui/export';
import { TxClipboard } from '@tectra-ng/utils/clipboard';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { TxNumberPipe } from '@tectra-ng/utils/number';
import { firstValueFrom } from 'rxjs';
import { Contact, ContactStatus } from '@moss-api/contacts';
import { CONTACTS_PAGE_SIZES, ContactsService } from '@moss-pages/contacts/shared/contacts-state';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import {
  CONTACTS_COLUMNS,
  CONTACTS_EXPORT_COLUMNS,
  CONTACTS_EXPORT_FORMATS,
  CONTACTS_INLINE_ACTIONS,
} from '../../data/contacts-list.data';
import { ContactsFilterOption } from '../../types/contacts-filter-option.interface';
import { CONTACTS_LIST_SCOPE } from '../../data/contacts-list-scope.data';
import { provideContactsListScope } from '../../providers/transloco.provider';
import {
  CONTACT_STATUSES,
  ContactStatusPillComponent,
} from '@moss-pages/contacts/shared/contact-status';
import { ContactsFiltersComponent } from '../contacts-filters/contacts-filters.component';
import { ContactsSkeletonComponent } from '../contacts-skeleton/contacts-skeleton.component';
import { ContactsBulkBarComponent } from '../contacts-bulk-bar/contacts-bulk-bar.component';
import { MossFeaturesService } from '@moss-pages/shared/config';

@Component({
  selector: 'moss-contacts-list',
  imports: [
    TxDatePipe,
    TxNumberPipe,
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxAvatar,
    TxButton,
    TxHighlightText,
    TxMessage,
    TxMessageActions,
    TxTable,
    TxTableAction,
    TxTableActions,
    TxTableActionsTemplate,
    TxTableCell,
    TxTableEmpty,
    TxTooltip,
    TxExport,
    TxPluralFormPipe,
    TxRelativeTimePipe,
    ErrorMessagePipe,
    ContactStatusPillComponent,
    ContactsFiltersComponent,
    ContactsSkeletonComponent,
    ContactsBulkBarComponent,
  ],
  providers: [provideContactsListScope()],
  templateUrl: './contacts-list.component.html',
  styleUrl: './contacts-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactsListComponent {
  private contactsService = inject(ContactsService);
  private txConfirmService = inject(TxConfirmService);
  private txClipboard = inject(TxClipboard);
  private translocoService = inject(TranslocoService);
  private destroyRef = inject(DestroyRef);
  private mossFeaturesService = inject(MossFeaturesService);
  private columnHeaders = translateObjectSignal('columns', {}, CONTACTS_LIST_SCOPE);
  private exportTitles = translateObjectSignal('exportFields', {}, CONTACTS_LIST_SCOPE);
  private statusTexts = translateObjectSignal('status', {}, CONTACTS_LIST_SCOPE);

  protected readonly features = this.mossFeaturesService.features;
  protected readonly inlineActions = CONTACTS_INLINE_ACTIONS;
  protected readonly pageSizes = CONTACTS_PAGE_SIZES;
  protected readonly exportFormats = CONTACTS_EXPORT_FORMATS;
  protected readonly selection = this.contactsService.selection;
  protected readonly isBulkSaving = this.contactsService.isBulkSaving;
  protected readonly exportAll = () => this.contactsService.exportContacts();
  protected readonly exportFields = computed<TxExportField<Contact>[]>(() => {
    const titles = this.exportTitles();
    const statuses = this.statusTexts();
    return CONTACTS_EXPORT_COLUMNS.map((column) => ({
      field: column.field,
      title: titles?.[column.key] ?? '',
      type: column.type,
      aggregator: (value: unknown) => {
        if (column.key === 'status') {
          return statuses?.[String(value)] ?? value;
        }
        return column.type && typeof value === 'string' ? new Date(value) : value;
      },
    }));
  });
  protected readonly statusOptions = computed<ContactsFilterOption[]>(() => {
    const texts = this.statusTexts();
    return CONTACT_STATUSES.map((status) => ({ label: texts?.[status] ?? '', value: status }));
  });
  protected readonly contacts = this.contactsService.contacts;
  protected readonly contactsPage = this.contactsService.contactsPage;
  protected readonly filters = this.contactsService.filters;
  protected readonly first = this.contactsService.first;
  protected readonly total = this.contactsService.total;
  protected readonly deletingId = this.contactsService.deletingId;
  protected readonly assigningId = this.contactsService.assigningId;
  protected readonly currentUserId = this.contactsService.currentUserId;
  protected readonly columns = computed<TxTableColumn[]>(() => {
    const headers = this.columnHeaders();
    return CONTACTS_COLUMNS.map((column) => ({ ...column, header: headers?.[column.field] ?? '' }));
  });

  constructor() {
    this.contactsService.retryFailedContacts();
  }

  changePage(event: TxTableLazyLoadEvent): void {
    this.contactsService.changePage(event);
  }

  changeSelection(selection: Contact | Contact[] | null): void {
    this.contactsService.changeSelection(Array.isArray(selection) ? selection : []);
  }

  clearSelection(): void {
    this.contactsService.clearSelection();
  }

  changeSelectedStatus(status: ContactStatus): void {
    this.contactsService
      .updateSelectedContacts({ status })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe();
  }

  assignSelectedToMe(): void {
    const ownerId = this.currentUserId();
    if (!ownerId) {
      return;
    }
    this.contactsService
      .updateSelectedContacts({ ownerId })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe();
  }

  confirmDeleteSelected(): void {
    const count = this.selection().length;
    const key = `${MossTranslationScope.ContactsList}.bulk.confirmDelete`;
    void this.txConfirmService.dialog({
      title: this.translocoService.translate(`${key}.title`, { count }),
      message: this.translocoService.translate(`${key}.message`),
      severity: 'danger',
      icon: 'trash',
      acceptLabel: this.translocoService.translate(`${key}.accept`),
      rejectLabel: this.translocoService.translate(`${key}.reject`),
      accept: () =>
        firstValueFrom(
          this.contactsService.deleteSelectedContacts().pipe(takeUntilDestroyed(this.destroyRef)),
        ),
    });
  }

  resetFilters(): void {
    this.contactsService.resetFilters();
  }

  reloadContacts(): void {
    this.contacts.reload();
  }

  copyEmail(contact: Contact): void {
    void this.txClipboard.copy(contact.email, {
      message: this.translocoService.translate(`${MossTranslationScope.ContactsList}.copied`),
    });
  }

  assignContactToMe(contact: Contact): void {
    this.contactsService
      .assignContactToMe(contact)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe();
  }

  confirmDelete(contact: Contact): void {
    const key = `${MossTranslationScope.ContactsList}.confirmDelete`;
    void this.txConfirmService.dialog({
      title: this.translocoService.translate(`${key}.title`, { name: contact.name }),
      message: this.translocoService.translate(`${key}.message`),
      severity: 'danger',
      icon: 'trash',
      acceptLabel: this.translocoService.translate(`${key}.accept`),
      rejectLabel: this.translocoService.translate(`${key}.reject`),
      accept: () =>
        firstValueFrom(
          this.contactsService.deleteContact(contact.id).pipe(takeUntilDestroyed(this.destroyRef)),
        ),
    });
  }
}
