import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { Meeting, MeetingStatus } from '@moss-api/calendar';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import {
  TxMonthCalendar,
  TxMonthCalendarEvent,
  TxMonthCalendarLabels,
} from '@tectra-ng/ui/month-calendar';
import { TxDatePipe, toIsoDay } from '@tectra-ng/utils/date';
import { CALENDAR_MONTH_FORMAT, MEETING_TYPE_TONES } from '../../data/calendar.data';
import { CALENDAR_SCOPE } from '../../data/calendar-scope.data';

@Component({
  selector: 'moss-calendar-month',
  imports: [TranslocoDirective, TxButton, TxCard, TxMonthCalendar, TxDatePipe],
  templateUrl: './calendar-month.component.html',
  styleUrl: './calendar-month.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalendarMonthComponent {
  private texts = translateObjectSignal('month', {}, CALENDAR_SCOPE);

  readonly month = input.required<Date>();
  readonly today = input.required<Date>();
  readonly selectedDay = input.required<Date>();
  readonly meetings = input.required<Meeting[]>();

  readonly monthShifted = output<number>();
  readonly todayShown = output<void>();
  readonly daySelected = output<Date>();
  readonly meetingOpened = output<Meeting>();

  protected readonly monthFormat = CALENDAR_MONTH_FORMAT;
  protected readonly events = computed<TxMonthCalendarEvent[]>(() =>
    this.meetings().map((meeting) => ({
      id: meeting.id,
      start: toIsoDay(meeting.startsAt),
      title: meeting.title,
      tone:
        meeting.status === MeetingStatus.Cancelled ? 'neutral' : MEETING_TYPE_TONES[meeting.type],
      avatar: {
        name: (meeting.attendees.find((attendee) => attendee.company) ?? meeting.attendees[0])
          ?.name,
      },
    })),
  );
  protected readonly meetingsById = computed<Record<string, Meeting>>(() =>
    Object.fromEntries(this.meetings().map((meeting) => [meeting.id, meeting])),
  );
  protected readonly labels = computed<Partial<TxMonthCalendarLabels>>(() => {
    const texts = this.texts();
    return { more: texts?.['more'], region: texts?.['region'] };
  });
  protected readonly isCurrentMonth = computed(
    () =>
      this.month().getFullYear() === this.today().getFullYear() &&
      this.month().getMonth() === this.today().getMonth(),
  );

  openMeeting(event: TxMonthCalendarEvent): void {
    const meeting = this.meetingsById()[event.id];
    if (meeting) {
      this.meetingOpened.emit(meeting);
    }
  }
}
