import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective, translateSignal } from '@jsverse/transloco';
import { TxWizardStepHead } from '@tectra-ng/blocks/wizard';
import { TxField } from '@tectra-ng/ui/field';
import { TxMessage } from '@tectra-ng/ui/message';
import { TxSelect } from '@tectra-ng/ui/select';
import { CONTACTS_IMPORT_FIELDS, CONTACTS_IMPORT_REQUIRED } from '../../data/contacts-import.data';
import { CONTACTS_IMPORT_SCOPE } from '../../data/contacts-import-scope.data';
import { ColumnMapping } from '../../types/column-mapping.type';
import { ContactsImportField } from '../../types/contacts-import-field.enum';
import { CsvTable } from '../../types/csv-table.interface';
import { FieldMappingChange } from '../../types/field-mapping-change.interface';
import { MappingOption } from '../../types/mapping-option.interface';
import { MappingRow } from '../../types/mapping-row.interface';

@Component({
  selector: 'moss-import-mapping-step',
  imports: [FormsModule, TranslocoDirective, TxWizardStepHead, TxField, TxMessage, TxSelect],
  templateUrl: './import-mapping-step.component.html',
  styleUrl: './import-mapping-step.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImportMappingStepComponent {
  private skipLabel = translateSignal('mapping.skip', {}, CONTACTS_IMPORT_SCOPE);

  readonly table = input.required<CsvTable>();
  readonly mapping = input.required<ColumnMapping>();
  readonly missing = input<readonly ContactsImportField[]>([]);
  readonly showErrors = input(false);

  readonly fieldMapped = output<FieldMappingChange>();

  protected readonly options = computed<MappingOption[]>(() => [
    { label: this.skipLabel(), value: null },
    ...this.table().headers.map((header, index) => ({ label: header, value: index })),
  ]);
  protected readonly rows = computed<MappingRow[]>(() => {
    const first = this.table().rows[0] ?? [];
    const mapping = this.mapping();
    const missing = this.missing();
    return CONTACTS_IMPORT_FIELDS.map((field) => {
      const column = mapping[field];
      return {
        field,
        column,
        required: CONTACTS_IMPORT_REQUIRED.includes(field),
        missing: this.showErrors() && missing.includes(field),
        example: column === null ? '' : (first[column] ?? '').trim(),
      };
    });
  });
  protected readonly hasMissing = computed(() => this.showErrors() && this.missing().length > 0);
}
