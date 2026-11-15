import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import {
  TxDataView,
  TxDataViewEmpty,
  TxDataViewGrid,
  TxDataViewHeader,
  TxDataViewLayout,
  TxDataViewLayoutSwitch,
  TxDataViewLazyLoadEvent,
  TxDataViewList,
} from '@tectra-ng/ui/data-view';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxNumberPipe } from '@tectra-ng/utils/number';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { COMPANIES_PAGE_SIZES } from '../../data/companies-list.data';
import { provideCompaniesListScope } from '../../providers/transloco.provider';
import { CompaniesListService } from '../../services/companies-list.service';
import { CompaniesFiltersComponent } from '../companies-filters/companies-filters.component';
import { CompaniesSkeletonComponent } from '../companies-skeleton/companies-skeleton.component';
import { CompanyCardComponent } from '../company-card/company-card.component';
import { CompanyRowComponent } from '../company-row/company-row.component';

@Component({
  selector: 'moss-companies-list',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxButton,
    TxDataView,
    TxDataViewEmpty,
    TxDataViewGrid,
    TxDataViewHeader,
    TxDataViewLayoutSwitch,
    TxDataViewList,
    TxMessage,
    TxMessageActions,
    TxNumberPipe,
    TxPluralFormPipe,
    ErrorMessagePipe,
    CompaniesFiltersComponent,
    CompaniesSkeletonComponent,
    CompanyCardComponent,
    CompanyRowComponent,
  ],
  providers: [provideCompaniesListScope(), CompaniesListService],
  templateUrl: './companies-list.component.html',
  styleUrl: './companies-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompaniesListComponent {
  private companiesListService = inject(CompaniesListService);

  protected readonly pageSizes = COMPANIES_PAGE_SIZES;
  protected readonly filters = this.companiesListService.filters;
  protected readonly companies = this.companiesListService.companies;
  protected readonly companiesPage = this.companiesListService.companiesPage;
  protected readonly total = this.companiesListService.total;
  protected readonly first = this.companiesListService.first;
  protected readonly hasFilters = this.companiesListService.hasFilters;

  changePage(event: TxDataViewLazyLoadEvent): void {
    this.companiesListService.changePage(event);
  }

  changeLayout(layout: TxDataViewLayout): void {
    this.companiesListService.changeLayout(layout);
  }

  resetFilters(): void {
    this.companiesListService.resetFilters();
  }

  reloadCompanies(): void {
    this.companiesListService.reloadCompanies();
  }
}
