import { InvoicesQuery } from '@moss-api/invoices';

export type InvoicesFiltersPatch = Partial<Pick<InvoicesQuery, 'search' | 'status' | 'kind'>>;
