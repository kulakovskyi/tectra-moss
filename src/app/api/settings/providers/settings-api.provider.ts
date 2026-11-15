import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { SettingsApiService } from '../api/settings-api.service';
import { SettingsHttpApiService } from '../api/settings-http-api.service';
import { SettingsMockApiService } from '../api/settings-mock-api.service';

export function provideSettingsApi(mode: ApiMode): Provider {
  return {
    provide: SettingsApiService,
    useExisting: mode === 'http' ? SettingsHttpApiService : SettingsMockApiService,
  };
}
