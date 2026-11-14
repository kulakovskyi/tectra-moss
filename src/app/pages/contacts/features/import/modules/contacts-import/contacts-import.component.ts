import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxMascot } from '@tectra-ng/blocks/mascot';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import {
  TxWizardDirection,
  TxWizardFooter,
  TxWizardLayout,
  TxWizardProgress,
  TxWizardStage,
} from '@tectra-ng/blocks/wizard';
import { TxButton } from '@tectra-ng/ui/button';
import {
  CONTACTS_IMPORT_MASCOT,
  CONTACTS_IMPORT_STEPS,
  CONTACTS_IMPORT_WIZARD_DT,
} from '../../data/contacts-import.data';
import { CONTACTS_IMPORT_SCOPE } from '../../data/contacts-import-scope.data';
import { provideContactsImportScope } from '../../providers/transloco.provider';
import { ContactsImportService } from '../../services/contacts-import.service';
import { ContactsImportStep } from '../../types/contacts-import-step.enum';
import { FieldMappingChange } from '../../types/field-mapping-change.interface';
import { ImportMappingStepComponent } from '../import-mapping-step/import-mapping-step.component';
import { ImportPreviewStepComponent } from '../import-preview-step/import-preview-step.component';
import { ImportProgressStepComponent } from '../import-progress-step/import-progress-step.component';
import { ImportUploadStepComponent } from '../import-upload-step/import-upload-step.component';

@Component({
  selector: 'moss-contacts-import',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxMascot,
    TxPageHeader,
    TxWizardFooter,
    TxWizardLayout,
    TxWizardProgress,
    TxWizardStage,
    TxButton,
    ImportMappingStepComponent,
    ImportPreviewStepComponent,
    ImportProgressStepComponent,
    ImportUploadStepComponent,
  ],
  providers: [provideContactsImportScope(), ContactsImportService],
  templateUrl: './contacts-import.component.html',
  styleUrl: './contacts-import.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactsImportComponent {
  private contactsImportService = inject(ContactsImportService);
  private destroyRef = inject(DestroyRef);

  private stepTexts = translateObjectSignal('steps', {}, CONTACTS_IMPORT_SCOPE);

  protected readonly steps = ContactsImportStep;
  protected readonly stepCount = CONTACTS_IMPORT_STEPS.length;
  protected readonly wizardDt = CONTACTS_IMPORT_WIZARD_DT;
  protected readonly step = this.contactsImportService.step;
  protected readonly stepIndex = this.contactsImportService.stepIndex;
  protected readonly table = this.contactsImportService.table;
  protected readonly fileName = this.contactsImportService.fileName;
  protected readonly fileError = this.contactsImportService.fileError;
  protected readonly mapping = this.contactsImportService.mapping;
  protected readonly missingFields = this.contactsImportService.missingFields;
  protected readonly checkRows = this.contactsImportService.checkRows;
  protected readonly validCount = computed(() => this.contactsImportService.validRows().length);
  protected readonly job = this.contactsImportService.job;
  protected readonly isDone = this.contactsImportService.isDone;
  protected readonly isStarting = this.contactsImportService.isStarting;
  protected readonly rowCount = computed(() => this.table()?.rows.length ?? 0);
  protected readonly showErrors = signal(false);
  protected readonly direction = signal<TxWizardDirection>('forward');
  protected readonly stepLabels = computed(() => {
    const texts = this.stepTexts();
    return CONTACTS_IMPORT_STEPS.map((step) => texts?.[step] ?? '');
  });
  protected readonly caption = computed(() => this.stepLabels()[this.stepIndex()]);
  protected readonly mascotState = computed(() =>
    this.isDone() ? 'happy' : CONTACTS_IMPORT_MASCOT[this.step()],
  );

  selectFile(file: File): void {
    this.contactsImportService
      .readContactsFile(file)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.showErrors.set(false));
  }

  clearFile(): void {
    this.contactsImportService.clearContactsFile();
  }

  mapField(change: FieldMappingChange): void {
    this.contactsImportService.mapImportField(change.field, change.column);
  }

  goNext(): void {
    switch (this.step()) {
      case ContactsImportStep.Upload:
        if (!this.table()) {
          this.contactsImportService.requireContactsFile();
          return;
        }
        this.moveTo(ContactsImportStep.Mapping);
        return;
      case ContactsImportStep.Mapping:
        if (this.missingFields().length) {
          this.showErrors.set(true);
          return;
        }
        this.moveTo(ContactsImportStep.Preview);
        return;
      case ContactsImportStep.Preview:
        if (this.validCount()) {
          this.direction.set('forward');
          this.contactsImportService
            .startContactsImport()
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe();
        }
        return;
      default:
        return;
    }
  }

  goBack(): void {
    const previous = CONTACTS_IMPORT_STEPS[this.stepIndex() - 1];
    if (previous) {
      this.direction.set('back');
      this.showErrors.set(false);
      this.contactsImportService.goToImportStep(previous);
    }
  }

  restartImport(): void {
    this.direction.set('back');
    this.showErrors.set(false);
    this.contactsImportService.restartContactsImport();
  }

  private moveTo(step: ContactsImportStep): void {
    this.direction.set('forward');
    this.showErrors.set(false);
    this.contactsImportService.goToImportStep(step);
  }
}
