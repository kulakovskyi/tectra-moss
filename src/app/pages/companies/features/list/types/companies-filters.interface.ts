import { TxDataViewLayout } from '@tectra-ng/ui/data-view';
import { CompaniesQuery } from '@moss-api/companies';

export interface CompaniesFilters extends CompaniesQuery {
  layout: TxDataViewLayout;
}
