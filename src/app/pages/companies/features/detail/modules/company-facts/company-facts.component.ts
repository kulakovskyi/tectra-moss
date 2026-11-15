import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import {
  TxAccordion,
  TxAccordionContentTemplate,
  TxAccordionItem,
  TxAccordionValue,
} from '@tectra-ng/ui/accordion';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCountry } from '@tectra-ng/ui/country';
import { TxNumberPipe } from '@tectra-ng/utils/number';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { Company } from '@moss-api/companies';
import { COMPANY_FACT_SECTIONS } from '../../data/company-detail.data';
import { COMPANY_DETAIL_SCOPE } from '../../data/company-detail-scope.data';
import { CompanyFactSection } from '../../types/company-fact-section.enum';

@Component({
  selector: 'moss-company-facts',
  imports: [
    TranslocoDirective,
    TxAccordion,
    TxAccordionContentTemplate,
    TxButton,
    TxCountry,
    TxNumberPipe,
    TxPluralFormPipe,
  ],
  templateUrl: './company-facts.component.html',
  styleUrl: './company-facts.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompanyFactsComponent {
  private sectionTexts = translateObjectSignal('facts.sections', {}, COMPANY_DETAIL_SCOPE);

  readonly company = input.required<Company>();
  readonly isSaving = input(false);

  readonly edited = output();

  protected readonly section = CompanyFactSection;
  protected readonly open = signal<TxAccordionValue>([
    CompanyFactSection.Address,
    CompanyFactSection.Billing,
  ]);
  protected readonly items = computed<TxAccordionItem[]>(() => {
    const texts = this.sectionTexts();
    return COMPANY_FACT_SECTIONS.map((section) => ({
      value: section,
      header: texts?.[section] ?? '',
    }));
  });
}
