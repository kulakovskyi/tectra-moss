import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxWizardStepHead } from '@tectra-ng/blocks/wizard';
import { TxButton } from '@tectra-ng/ui/button';
import { TxFileUpload, TxFileUploadSelectEvent } from '@tectra-ng/ui/file-upload';
import { TxMessage } from '@tectra-ng/ui/message';
import { CONTACTS_IMPORT_SAMPLE_URL } from '../../data/contacts-import.data';

@Component({
  selector: 'moss-import-upload-step',
  imports: [TranslocoDirective, TxWizardStepHead, TxButton, TxFileUpload, TxMessage],
  templateUrl: './import-upload-step.component.html',
  styleUrl: './import-upload-step.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImportUploadStepComponent {
  protected readonly sampleUrl = CONTACTS_IMPORT_SAMPLE_URL;

  readonly fileName = input<string | null>(null);
  readonly rowCount = input(0);
  readonly error = input<string | null>(null);

  readonly fileSelected = output<File>();
  readonly cleared = output();

  selectFile(event: TxFileUploadSelectEvent): void {
    const file = event.files[0];
    if (file) {
      this.fileSelected.emit(file);
    }
  }
}
