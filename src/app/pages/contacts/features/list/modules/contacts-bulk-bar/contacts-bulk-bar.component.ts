import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import { TxExport, TxExportField, TxExportFormat } from '@tectra-ng/ui/export';
import { TxMenu, TxMenuItem, TxMenuTrigger } from '@tectra-ng/ui/menu';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { Contact, ContactStatus } from '@moss-api/contacts';
import { ContactsFilterOption } from '../../types/contacts-filter-option.interface';

@Component({
  selector: 'moss-contacts-bulk-bar',
  imports: [TranslocoDirective, TxButton, TxExport, TxMenu, TxMenuTrigger, TxPluralFormPipe],
  templateUrl: './contacts-bulk-bar.component.html',
  styleUrl: './contacts-bulk-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactsBulkBarComponent {
  readonly selection = input.required<Contact[]>();
  readonly statusOptions = input.required<ContactsFilterOption[]>();
  readonly exportFields = input.required<TxExportField<Contact>[]>();
  readonly exportFormats = input.required<readonly TxExportFormat[]>();
  readonly isBusy = input(false);
  readonly canExport = input(true);

  readonly statusChanged = output<ContactStatus>();
  readonly assigned = output();
  readonly deleted = output();
  readonly cleared = output();

  protected readonly count = computed(() => this.selection().length);
  protected readonly statusItems = computed<TxMenuItem[]>(() =>
    this.statusOptions().map((option) => ({
      label: option.label,
      command: () => this.statusChanged.emit(option.value as ContactStatus),
    })),
  );
}
