import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxConfetti } from '@tectra-ng/blocks/confetti';
import { TxWizardStepHead } from '@tectra-ng/blocks/wizard';
import { TxButton } from '@tectra-ng/ui/button';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { ContactsImportJob } from '@moss-api/contacts';

@Component({
  selector: 'moss-import-progress-step',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxConfetti,
    TxWizardStepHead,
    TxButton,
    TxProgressBar,
    TxPluralFormPipe,
  ],
  templateUrl: './import-progress-step.component.html',
  styleUrl: './import-progress-step.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImportProgressStepComponent {
  readonly job = input<ContactsImportJob | null>(null);
  readonly done = input(false);

  readonly restarted = output();

  protected readonly created = computed(() => this.job()?.created ?? 0);
  protected readonly skipped = computed(() => this.job()?.skipped ?? 0);
  protected readonly percent = computed(() => {
    const job = this.job();
    return job && job.total ? Math.round((job.processed / job.total) * 100) : 0;
  });
}
