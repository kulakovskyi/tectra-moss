import { Injectable, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { translateSignal } from '@jsverse/transloco';
import {
  CalendarApiService,
  Meeting,
  MeetingDraft,
  MeetingStatus,
  MeetingType,
} from '@moss-api/calendar';
import { isApiError } from '@moss-api/shared/http';
import { TxToastService } from '@tectra-ng/ui/toast';
import { addDays, addMonths, isSameDay, startOfDay, toIsoDay } from '@tectra-ng/utils/date';
import { txFilterState } from '@tectra-ng/utils/filter-state';
import { EMPTY, Observable, catchError, finalize, tap } from 'rxjs';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import { CALENDAR_INITIAL_FILTERS, CALENDAR_MONTH_EDGE_DAYS } from '../data/calendar.data';
import { CALENDAR_SCOPE } from '../data/calendar-scope.data';
import { parseIsoDay } from '../functions/parse-iso-day';

@Injectable()
export class CalendarService {
  private calendarApiService = inject(CalendarApiService);
  private apiErrorsService = inject(ApiErrorsService);
  private txToastService = inject(TxToastService);

  private bookedToast = translateSignal('toasts.booked', {}, CALENDAR_SCOPE);
  private cancelledToast = translateSignal('toasts.cancelled', {}, CALENDAR_SCOPE);

  readonly today = startOfDay(Date.now());

  readonly filters = txFilterState({
    key: 'moss.calendar.filters',
    initial: CALENDAR_INITIAL_FILTERS,
    url: true,
  });

  readonly monthStart = computed(() => {
    const month = this.filters.value().month;
    return month
      ? parseIsoDay(`${month}-01`)
      : new Date(this.today.getFullYear(), this.today.getMonth(), 1);
  });
  readonly selectedDay = computed(() => {
    const day = this.filters.value().day;
    if (day) {
      return parseIsoDay(day);
    }
    const start = this.monthStart();
    return start.getFullYear() === this.today.getFullYear() &&
      start.getMonth() === this.today.getMonth()
      ? this.today
      : start;
  });

  readonly meetings = rxResource({
    params: () => {
      const start = this.monthStart();
      return {
        from: toIsoDay(addDays(start, -CALENDAR_MONTH_EDGE_DAYS)),
        to: toIsoDay(addDays(addMonths(start, 1), CALENDAR_MONTH_EDGE_DAYS)),
        type: this.filters.value().type,
      };
    },
    stream: ({ params }) => this.calendarApiService.listMeetings(params),
  });

  readonly attendees = rxResource({
    stream: () => this.calendarApiService.listMeetingAttendees(),
  });

  private readonly bookingDay = signal<string | null>(null);
  readonly slots = rxResource({
    params: () => this.bookingDay() ?? undefined,
    stream: ({ params }) => this.calendarApiService.listMeetingSlots(params),
  });

  readonly meetingList = computed(() => (this.meetings.hasValue() ? this.meetings.value() : []));
  readonly slotList = computed(() => (this.slots.hasValue() ? this.slots.value() : []));
  readonly attendeeList = computed(() => (this.attendees.hasValue() ? this.attendees.value() : []));

  readonly dayMeetings = computed(() =>
    this.meetingList().filter((meeting) => isSameDay(meeting.startsAt, this.selectedDay())),
  );
  readonly monthMeetingsCount = computed(() => {
    const start = this.monthStart();
    return this.meetingList().filter((meeting) => {
      const date = new Date(meeting.startsAt);
      return (
        meeting.status === MeetingStatus.Scheduled &&
        date.getFullYear() === start.getFullYear() &&
        date.getMonth() === start.getMonth()
      );
    }).length;
  });
  readonly isEmpty = computed(
    () => this.meetings.hasValue() && !this.meetings.value().length && !this.filters.value().type,
  );

  readonly isBooking = signal(false);
  readonly cancellingId = signal<string | null>(null);
  readonly fieldErrors = signal<Record<string, string>>({});

  changeType(type: MeetingType | null): void {
    this.filters.patch({ type });
  }

  shiftMonth(months: number): void {
    this.filters.patch({
      month: toIsoDay(addMonths(this.monthStart(), months)).slice(0, 7),
      day: null,
    });
  }

  showToday(): void {
    this.filters.patch({ month: null, day: null });
  }

  selectDay(day: Date): void {
    this.filters.patch({
      month: toIsoDay(day).slice(0, 7),
      day: toIsoDay(day),
    });
  }

  changeBookingDay(day: Date | null): void {
    this.bookingDay.set(day ? toIsoDay(day) : null);
  }

  reloadMeetings(): void {
    this.meetings.reload();
  }

  reloadSlots(): void {
    this.slots.reload();
  }

  clearFieldErrors(): void {
    this.fieldErrors.set({});
  }

  bookMeeting(draft: MeetingDraft): Observable<Meeting> {
    this.isBooking.set(true);
    this.fieldErrors.set({});
    return this.calendarApiService.createMeeting(draft).pipe(
      tap((meeting) => {
        this.txToastService.success(this.bookedToast());
        this.selectDay(new Date(meeting.startsAt));
        this.meetings.reload();
        this.slots.reload();
      }),
      catchError((error: unknown) => {
        if (isApiError(error)) {
          this.fieldErrors.set(error.fieldErrors);
          if (error.fieldErrors['startsAt']) {
            this.slots.reload();
          }
        }
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isBooking.set(false)),
    );
  }

  cancelMeeting(id: string): Observable<Meeting> {
    this.cancellingId.set(id);
    return this.calendarApiService.cancelMeeting(id).pipe(
      tap(() => {
        this.txToastService.success(this.cancelledToast());
        this.meetings.reload();
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.cancellingId.set(null)),
    );
  }
}
