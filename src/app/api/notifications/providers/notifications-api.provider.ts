import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { NotificationsApiService } from '../api/notifications-api.service';
import { NotificationsHttpApiService } from '../api/notifications-http-api.service';
import { NotificationsMockApiService } from '../api/notifications-mock-api.service';

export function provideNotificationsApi(mode: ApiMode): Provider {
  return {
    provide: NotificationsApiService,
    useExisting: mode === 'http' ? NotificationsHttpApiService : NotificationsMockApiService,
  };
}
