import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { InboxApiService } from '../api/inbox-api.service';
import { InboxHttpApiService } from '../api/inbox-http-api.service';
import { InboxMockApiService } from '../api/inbox-mock-api.service';

export function provideInboxApi(mode: ApiMode): Provider {
  return {
    provide: InboxApiService,
    useExisting: mode === 'http' ? InboxHttpApiService : InboxMockApiService,
  };
}
