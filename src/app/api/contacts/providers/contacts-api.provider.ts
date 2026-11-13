import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { ContactsApiService } from '../api/contacts-api.service';
import { ContactsHttpApiService } from '../api/contacts-http-api.service';
import { ContactsMockApiService } from '../api/contacts-mock-api.service';

export function provideContactsApi(mode: ApiMode): Provider {
  return {
    provide: ContactsApiService,
    useExisting: mode === 'http' ? ContactsHttpApiService : ContactsMockApiService,
  };
}
