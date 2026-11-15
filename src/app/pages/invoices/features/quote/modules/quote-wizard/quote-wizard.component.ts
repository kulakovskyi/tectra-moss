import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { AbstractControl, FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import {
  TxWizardDirection,
  TxWizardFooter,
  TxWizardLayout,
  TxWizardProgress,
  TxWizardStage,
} from '@tectra-ng/blocks/wizard';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxButton } from '@tectra-ng/ui/button';
import { MS_IN_DAY } from '@tectra-ng/utils/date';
import { trackFormChanges } from '@tectra-ng/utils/form-changes';
import { TxFormValidation } from '@tectra-ng/utils/form-validation';
import { map } from 'rxjs';
import { invoiceTotals } from '@moss-pages/invoices/shared/invoices-state';
import { UnsavedChanges } from '@moss-pages/shared/guards';
import {
  QUOTE_CURRENCY,
  QUOTE_DEFAULT_PAYMENT_TERMS,
  QUOTE_DEFAULT_TAX_RATE,
  QUOTE_NOTES_MAX_LENGTH,
  QUOTE_PAYMENT_TERMS,
  QUOTE_PERCENT_FORMAT,
  QUOTE_STEPS,
  QUOTE_STEP_ICONS,
  QUOTE_TAX_RATES,
  QUOTE_WIZARD_DT,
} from '../../data/quote-wizard.data';
import { QUOTE_WIZARD_SCOPE } from '../../data/quote-wizard-scope.data';
import { createLineGroup } from '../../functions/create-line-group';
import { toInvoiceDraft } from '../../functions/to-invoice-draft';
import { provideQuoteWizardScope } from '../../providers/transloco.provider';
import { QuoteWizardService } from '../../services/quote-wizard.service';
import { QuoteFormControls, QuoteLineControls } from '../../types/quote-form.interface';
import { QuoteItemGroup } from '../../types/quote-item-group.interface';
import { QuoteOption } from '../../types/quote-option.interface';
import { QuoteReviewLine } from '../../types/quote-review-line.interface';
import { QuoteStep } from '../../types/quote-step.enum';
import { QuoteCustomerStepComponent } from '../quote-customer-step/quote-customer-step.component';
import { QuoteItemsStepComponent } from '../quote-items-step/quote-items-step.component';
import { QuotePreviewComponent } from '../quote-preview/quote-preview.component';
import { QuoteReviewStepComponent } from '../quote-review-step/quote-review-step.component';
import { QuoteTermsStepComponent } from '../quote-terms-step/quote-terms-step.component';

@Component({
  selector: 'moss-quote-wizard',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxPageHeader,
    TxWizardFooter,
    TxWizardLayout,
    TxWizardProgress,
    TxWizardStage,
    TxButton,
    QuoteCustomerStepComponent,
    QuoteItemsStepComponent,
    QuotePreviewComponent,
    QuoteReviewStepComponent,
    QuoteTermsStepComponent,
  ],
  providers: [provideQuoteWizardScope(), QuoteWizardService, TxFormValidation],
  templateUrl: './quote-wizard.component.html',
  styleUrl: './quote-wizard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuoteWizardComponent implements UnsavedChanges {
  private quoteWizardService = inject(QuoteWizardService);
  private txFormValidation = inject(TxFormValidation);
  private txLocaleService = inject(TxLocaleService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);
  private stepTexts = translateObjectSignal('steps', {}, QUOTE_WIZARD_SCOPE);
  private termTexts = translateObjectSignal('terms.options', {}, QUOTE_WIZARD_SCOPE);
  private categoryTexts = translateObjectSignal('categories', {}, QUOTE_WIZARD_SCOPE);

  readonly form = new FormGroup<QuoteFormControls>({
    customer: new FormGroup({
      customerId: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    }),
    items: new FormGroup({
      lines: new FormArray<FormGroup<QuoteLineControls>>([], [Validators.required]),
    }),
    terms: new FormGroup({
      issueDate: new FormControl(new Date(), {
        nonNullable: true,
        validators: [Validators.required],
      }),
      paymentTerms: new FormControl(QUOTE_DEFAULT_PAYMENT_TERMS, { nonNullable: true }),
      taxRate: new FormControl(QUOTE_DEFAULT_TAX_RATE, { nonNullable: true }),
      notes: new FormControl('', {
        nonNullable: true,
        validators: [Validators.maxLength(QUOTE_NOTES_MAX_LENGTH)],
      }),
    }),
  });

  readonly changes = trackFormChanges(this.form);

  private readonly value = toSignal(
    this.form.valueChanges.pipe(map(() => this.form.getRawValue())),
    {
      initialValue: this.form.getRawValue(),
    },
  );

  protected readonly steps = QuoteStep;
  protected readonly stepCount = QUOTE_STEPS.length;
  protected readonly wizardDt = QUOTE_WIZARD_DT;
  protected readonly currency = QUOTE_CURRENCY;
  protected readonly step = signal(QuoteStep.Customer);
  protected readonly direction = signal<TxWizardDirection>('forward');
  protected readonly stepIndex = computed(() => QUOTE_STEPS.indexOf(this.step()));
  protected readonly stepIcon = computed(() => QUOTE_STEP_ICONS[this.step()]);
  protected readonly customers = this.quoteWizardService.customers;
  protected readonly items = this.quoteWizardService.items;
  protected readonly isSaving = this.quoteWizardService.isSaving;
  protected readonly customerList = computed(() =>
    this.customers.hasValue() ? this.customers.value() : [],
  );
  protected readonly itemList = computed(() => (this.items.hasValue() ? this.items.value() : []));
  protected readonly stepLabels = computed(() => {
    const texts = this.stepTexts();
    return QUOTE_STEPS.map((step) => texts?.[step] ?? '');
  });
  protected readonly caption = computed(() => this.stepLabels()[this.stepIndex()]);
  protected readonly customer = computed(() =>
    this.customerList().find((item) => item.id === this.value().customer.customerId),
  );
  protected readonly itemGroups = computed<QuoteItemGroup[]>(() => {
    const texts = this.categoryTexts();
    const items = this.itemList();
    return [...new Set(items.map((item) => item.category))].map((category) => ({
      label: texts?.[category] ?? '',
      items: items.filter((item) => item.category === category),
    }));
  });
  protected readonly reviewLines = computed<QuoteReviewLine[]>(() =>
    this.value().items.lines.map((line, index) => ({
      id: index,
      description: line.description,
      quantity: line.quantity,
      unitPrice: line.unitPrice,
      total: line.quantity * line.unitPrice,
    })),
  );
  protected readonly lineTotals = computed(() => this.reviewLines().map((line) => line.total));
  protected readonly totals = computed(() =>
    invoiceTotals(this.reviewLines(), this.value().terms.taxRate),
  );
  protected readonly dueDate = computed(() => {
    const terms = this.value().terms;
    return new Date(terms.issueDate.getTime() + terms.paymentTerms * MS_IN_DAY);
  });
  protected readonly termOptions = computed<QuoteOption<number>[]>(() => {
    const texts = this.termTexts();
    return QUOTE_PAYMENT_TERMS.map((days) => ({ label: texts?.[`d${days}`] ?? '', value: days }));
  });
  protected readonly taxOptions = computed<QuoteOption<number>[]>(() => {
    this.txLocaleService.locale();
    return QUOTE_TAX_RATES.map((rate) => ({
      label: this.txLocaleService.formatNumber(rate, QUOTE_PERCENT_FORMAT),
      value: rate,
    }));
  });
  protected readonly taxLabel = computed(
    () =>
      this.taxOptions().find((option) => option.value === this.value().terms.taxRate)?.label ?? '',
  );

  constructor() {
    this.addLine();
    this.changes.commit();
  }

  hasUnsavedChanges(): boolean {
    return this.changes.changed() && !this.isSaving();
  }

  addLine(): void {
    const line = createLineGroup();
    line.controls.itemId.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((itemId) => {
        const item = this.itemList().find((option) => option.id === itemId);
        if (item) {
          line.patchValue({
            productId: item.productId,
            description: item.label,
            unitPrice: item.price,
          });
        }
      });
    this.form.controls.items.controls.lines.push(line);
  }

  removeLine(index: number): void {
    this.form.controls.items.controls.lines.removeAt(index);
  }

  goNext(): void {
    const group = this.groupOf(this.step());
    if (!group) {
      this.saveQuote();
      return;
    }
    if (group.invalid) {
      this.txFormValidation.scrollToFirstInvalid(group);
      return;
    }
    this.direction.set('forward');
    this.step.set(QUOTE_STEPS[this.stepIndex() + 1]);
  }

  goBack(): void {
    const previous = QUOTE_STEPS[this.stepIndex() - 1];
    if (previous) {
      this.direction.set('back');
      this.step.set(previous);
    }
  }

  reloadCustomers(): void {
    this.customers.reload();
  }

  reloadItems(): void {
    this.items.reload();
  }

  private saveQuote(): void {
    const invalid = QUOTE_STEPS.find((step) => this.groupOf(step)?.invalid);
    if (invalid) {
      this.direction.set('back');
      this.step.set(invalid);
      return;
    }
    this.quoteWizardService
      .createQuote(toInvoiceDraft(this.form))
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((quote) => {
        this.changes.commit();
        void this.router.navigate(['/invoices', quote.id]);
      });
  }

  private groupOf(step: QuoteStep): AbstractControl | null {
    switch (step) {
      case QuoteStep.Customer:
        return this.form.controls.customer;
      case QuoteStep.Items:
        return this.form.controls.items;
      case QuoteStep.Terms:
        return this.form.controls.terms;
      default:
        return null;
    }
  }
}
