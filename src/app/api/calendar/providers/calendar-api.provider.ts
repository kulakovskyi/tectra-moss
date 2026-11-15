import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { CalendarApiService } from '../api/calendar-api.service';
import { CalendarHttpApiService } from '../api/calendar-http-api.service';
import { CalendarMockApiService } from '../api/calendar-mock-api.service';

export function provideCalendarApi(mode: ApiMode): Provider {
  return {
    provide: CalendarApiService,
    useExisting: mode === 'http' ? CalendarHttpApiService : CalendarMockApiService,
  };
}
