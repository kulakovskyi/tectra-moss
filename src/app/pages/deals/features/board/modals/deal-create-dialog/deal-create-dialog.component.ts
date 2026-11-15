import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import { TxDatePicker } from '@tectra-ng/ui/datepicker';
import {
  TxDialogClose,
  TxDialogContent,
  TxDialogFooter,
  TxDialogHeader,
  injectDialogRef,
} from '@tectra-ng/ui/dialog';
import { TxField } from '@tectra-ng/ui/field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxInputNumber } from '@tectra-ng/ui/input-number';
import { TxSelect } from '@tectra-ng/ui/select';
import { MS_IN_DAY } from '@tectra-ng/utils/date';
import { TxScrollToInvalid } from '@tectra-ng/utils/form-validation';
import { DealStage } from '@moss-api/deals';
import { MossSessionService } from '@moss-pages/shared/auth';
import {
  DEAL_DEFAULT_CLOSE_DAYS,
  DEAL_NAME_MAX_LENGTH,
  DEAL_NEW_STAGES,
} from '../../data/deals-board.data';
import { DEALS_BOARD_SCOPE } from '../../data/deals-board-scope.data';
import { toDealDraft } from '../../functions/to-deal-draft';
import { provideDealsBoardScope } from '../../providers/transloco.provider';
import { DealsBoardService } from '../../services/deals-board.service';
import { DealCreateControls } from '../../types/deal-create-controls.interface';
import { DealsOption } from '../../types/deals-option.interface';

@Component({
  selector: 'moss-deal-create-dialog',
  imports: [
    ReactiveFormsModule,
    TranslocoDirective,
    TxButton,
    TxDatePicker,
    TxDialogClose,
    TxDialogContent,
    TxDialogFooter,
    TxDialogHeader,
    TxField,
    TxInput,
    TxInputNumber,
    TxSelect,
    TxScrollToInvalid,
  ],
  providers: [provideDealsBoardScope()],
  templateUrl: './deal-create-dialog.component.html',
  styleUrl: './deal-create-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DealCreateDialogComponent {
  private dealsBoardService = inject(DealsBoardService);
  private mossSessionService = inject(MossSessionService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);
  private dialogRef = injectDialogRef<boolean>();
  private stageTexts = translateObjectSignal('stages', {}, DEALS_BOARD_SCOPE);

  protected readonly today = new Date();
  protected readonly isCreating = this.dealsBoardService.isCreating;
  protected readonly fieldErrors = this.dealsBoardService.createErrors;
  protected readonly companies = this.dealsBoardService.companyOptions;
  protected readonly form = new FormGroup<DealCreateControls>({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(DEAL_NAME_MAX_LENGTH)],
    }),
    companyId: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    ownerId: new FormControl(this.mossSessionService.user()?.id ?? '', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    stage: new FormControl(DealStage.Lead, { nonNullable: true }),
    amount: new FormControl(0, { nonNullable: true, validators: [Validators.min(0)] }),
    closeDate: new FormControl<Date | null>(
      new Date(this.today.getTime() + DEAL_DEFAULT_CLOSE_DAYS * MS_IN_DAY),
      { validators: [Validators.required] },
    ),
  });
  protected readonly companyOptions = computed<DealsOption[]>(() =>
    (this.companies.hasValue() ? this.companies.value() : []).map((company) => ({
      label: company.name,
      value: company.id,
    })),
  );
  protected readonly ownerOptions = computed<DealsOption[]>(() =>
    (this.dealsBoardService.owners.hasValue() ? this.dealsBoardService.owners.value() : []).map(
      (owner) => ({ label: owner.name, value: owner.id }),
    ),
  );
  protected readonly stageOptions = computed<DealsOption[]>(() => {
    const texts = this.stageTexts();
    return DEAL_NEW_STAGES.map((stage) => ({ label: texts?.[stage] ?? '', value: stage }));
  });

  constructor() {
    this.dealsBoardService.clearCreateErrors();
  }

  createDeal(): void {
    this.dealsBoardService
      .createDeal(toDealDraft(this.form.getRawValue()))
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((deal) => {
        this.dialogRef.close(true);
        void this.router.navigate(['/deals', deal.id]);
      });
  }
}
