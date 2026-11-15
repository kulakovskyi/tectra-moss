import { Routes } from '@angular/router';

export const CALENDAR_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./modules/calendar-page/calendar-page.component').then(
        (m) => m.CalendarPageComponent,
      ),
  },
];
