import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { HelpCenterApiService } from '../api/help-center-api.service';
import { HelpCenterHttpApiService } from '../api/help-center-http-api.service';
import { HelpCenterMockApiService } from '../api/help-center-mock-api.service';

export function provideHelpCenterApi(mode: ApiMode): Provider {
  return {
    provide: HelpCenterApiService,
    useExisting: mode === 'http' ? HelpCenterHttpApiService : HelpCenterMockApiService,
  };
}
