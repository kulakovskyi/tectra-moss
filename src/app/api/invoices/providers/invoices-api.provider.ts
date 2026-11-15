import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { InvoicesApiService } from '../api/invoices-api.service';
import { InvoicesHttpApiService } from '../api/invoices-http-api.service';
import { InvoicesMockApiService } from '../api/invoices-mock-api.service';

export function provideInvoicesApi(mode: ApiMode): Provider {
  return {
    provide: InvoicesApiService,
    useExisting: mode === 'http' ? InvoicesHttpApiService : InvoicesMockApiService,
  };
}
