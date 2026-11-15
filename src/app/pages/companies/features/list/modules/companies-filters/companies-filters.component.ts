import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import {
  TxFilterField,
  TxFiltersPanel,
  TxFiltersReset,
  TxHasFilterValuePipe,
} from '@tectra-ng/blocks/filters-panel';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCountrySelect } from '@tectra-ng/ui/country-select';
import { TxInput } from '@tectra-ng/ui/input';
import { TxLabel } from '@tectra-ng/ui/label';
import { TxSelect } from '@tectra-ng/ui/select';
import { TxTooltip } from '@tectra-ng/ui/tooltip';
import { TxDebounceInput } from '@tectra-ng/utils/debounce-input';
import { CompanyIndustry } from '@moss-api/companies';
import { COMPANY_INDUSTRIES } from '@moss-pages/companies/shared/companies-state';
import { COMPANIES_LIST_SCOPE } from '../../data/companies-list-scope.data';
import { COMPANY_COUNTRIES } from '../../data/companies-list.data';
import { CompaniesListService } from '../../services/companies-list.service';
import { CompaniesFilterOption } from '../../types/companies-filter-option.interface';

@Component({
  selector: 'moss-companies-filters',
  imports: [
    FormsModule,
    TranslocoDirective,
    TxFiltersPanel,
    TxFilterField,
    TxFiltersReset,
    TxHasFilterValuePipe,
    TxButton,
    TxCountrySelect,
    TxInput,
    TxLabel,
    TxSelect,
    TxTooltip,
    TxDebounceInput,
  ],
  templateUrl: './companies-filters.component.html',
  styleUrl: './companies-filters.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompaniesFiltersComponent {
  private companiesListService = inject(CompaniesListService);
  private industryTexts = translateObjectSignal('industries', {}, COMPANIES_LIST_SCOPE);

  protected readonly countries = COMPANY_COUNTRIES;
  protected readonly filters = this.companiesListService.filters;
  protected readonly companies = this.companiesListService.companies;
  protected readonly hasFilters = this.companiesListService.hasFilters;
  protected readonly industryOptions = computed<CompaniesFilterOption[]>(() => {
    const texts = this.industryTexts();
    return COMPANY_INDUSTRIES.map((industry) => ({
      label: texts?.[industry] ?? '',
      value: industry,
    }));
  });

  changeSearch(search: string): void {
    this.companiesListService.changeSearch(search);
  }

  changeIndustry(industry: CompanyIndustry | null): void {
    this.companiesListService.changeIndustry(industry);
  }

  changeCountry(country: string | string[] | null): void {
    this.companiesListService.changeCountry(typeof country === 'string' ? country : null);
  }

  resetFilters(): void {
    this.companiesListService.resetFilters();
  }
}
