import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxWizardStepHead } from '@tectra-ng/blocks/wizard';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxTable, TxTableCell, TxTableColumn } from '@tectra-ng/ui/table';
import { CONTACTS_IMPORT_PREVIEW_COLUMNS } from '../../data/contacts-import.data';
import { CONTACTS_IMPORT_SCOPE } from '../../data/contacts-import-scope.data';
import { ImportPreviewRow } from '../../types/import-preview-row.interface';

@Component({
  selector: 'moss-import-preview-step',
  imports: [TranslocoDirective, TxWizardStepHead, TxPill, TxTable, TxTableCell],
  templateUrl: './import-preview-step.component.html',
  styleUrl: './import-preview-step.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImportPreviewStepComponent {
  private columnHeaders = translateObjectSignal('preview.columns', {}, CONTACTS_IMPORT_SCOPE);

  readonly rows = input<ImportPreviewRow[]>([]);
  readonly validCount = input(0);

  protected readonly problemCount = computed(() => this.rows().length - this.validCount());
  protected readonly columns = computed<TxTableColumn[]>(() => {
    const headers = this.columnHeaders();
    return CONTACTS_IMPORT_PREVIEW_COLUMNS.map((column) => ({
      ...column,
      header: headers?.[column.field] ?? '',
    }));
  });
}
