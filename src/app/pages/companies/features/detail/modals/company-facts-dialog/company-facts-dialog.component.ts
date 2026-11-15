import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCountrySelect } from '@tectra-ng/ui/country-select';
import {
  TxDialogClose,
  TxDialogContent,
  TxDialogFooter,
  TxDialogHeader,
  injectDialogData,
  injectDialogRef,
} from '@tectra-ng/ui/dialog';
import { TxField } from '@tectra-ng/ui/field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxInputNumber } from '@tectra-ng/ui/input-number';
import { TxSelect } from '@tectra-ng/ui/select';
import { TxFormValidation } from '@tectra-ng/utils/form-validation';
import { TxValidators } from '@tectra-ng/utils/validators';
import { COMPANY_INDUSTRIES } from '@moss-pages/companies/shared/companies-state';
import { COMPANY_PAYMENT_TERMS_MAX, COMPANY_SIZES } from '../../data/company-detail.data';
import { COMPANY_DETAIL_SCOPE } from '../../data/company-detail-scope.data';
import { toCompanyDraft } from '../../functions/to-company-draft';
import { provideCompanyDetailScope } from '../../providers/transloco.provider';
import { CompanyDetailService } from '../../services/company-detail.service';
import { CompanyFactsControls } from '../../types/company-facts-controls.interface';
import { CompanyFactsDialogData } from '../../types/company-facts-dialog-data.interface';
import { CompanyDetailOption } from '../../types/company-option.interface';

@Component({
  selector: 'moss-company-facts-dialog',
  imports: [
    ReactiveFormsModule,
    TranslocoDirective,
    TxButton,
    TxCountrySelect,
    TxDialogClose,
    TxDialogContent,
    TxDialogFooter,
    TxDialogHeader,
    TxField,
    TxInput,
    TxInputNumber,
    TxSelect,
  ],
  providers: [provideCompanyDetailScope(), TxFormValidation],
  templateUrl: './company-facts-dialog.component.html',
  styleUrl: './company-facts-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompanyFactsDialogComponent {
  private companyDetailService = inject(CompanyDetailService);
  private destroyRef = inject(DestroyRef);
  private txFormValidation = inject(TxFormValidation);
  private dialogRef = injectDialogRef<boolean>();
  private data = injectDialogData<CompanyFactsDialogData>();
  private industryTexts = translateObjectSignal('industries', {}, COMPANY_DETAIL_SCOPE);
  private sizeTexts = translateObjectSignal('sizes', {}, COMPANY_DETAIL_SCOPE);

  private draft = toCompanyDraft(this.data.company);

  protected readonly companyName = this.data.company.name;
  protected readonly paymentTermsMax = COMPANY_PAYMENT_TERMS_MAX;
  protected readonly isSaving = this.companyDetailService.isSavingFacts;
  protected readonly fieldErrors = this.companyDetailService.factsErrors;
  protected readonly form = new FormGroup<CompanyFactsControls>({
    industry: new FormControl(this.draft.industry, { nonNullable: true }),
    size: new FormControl(this.draft.size, { nonNullable: true }),
    website: new FormControl(this.draft.website, {
      nonNullable: true,
      validators: [TxValidators.url()],
    }),
    country: new FormControl(this.draft.country, {
      nonNullable: true,
      validators: [Validators.required],
    }),
    city: new FormControl(this.draft.city, {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(80)],
    }),
    address: new FormControl(this.draft.address, {
      nonNullable: true,
      validators: [Validators.maxLength(160)],
    }),
    billingEmail: new FormControl(this.draft.billingEmail, {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    taxId: new FormControl(this.draft.taxId, {
      nonNullable: true,
      validators: [Validators.maxLength(32)],
    }),
    paymentTermsDays: new FormControl(this.draft.paymentTermsDays, {
      nonNullable: true,
      validators: [Validators.min(0), Validators.max(COMPANY_PAYMENT_TERMS_MAX)],
    }),
  });
  protected readonly industryOptions = computed<CompanyDetailOption[]>(() => {
    const texts = this.industryTexts();
    return COMPANY_INDUSTRIES.map((industry) => ({
      label: texts?.[industry] ?? '',
      value: industry,
    }));
  });
  protected readonly sizeOptions = computed<CompanyDetailOption[]>(() => {
    const texts = this.sizeTexts();
    return COMPANY_SIZES.map((size) => ({ label: texts?.[size] ?? '', value: size }));
  });

  constructor() {
    this.companyDetailService.clearFactsErrors();
  }

  saveFacts(): void {
    if (this.form.invalid) {
      this.txFormValidation.scrollToFirstInvalid(this.form);
      return;
    }
    this.companyDetailService
      .saveCompanyFacts(this.form.getRawValue())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.dialogRef.close(true));
  }
}
