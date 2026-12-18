import { TxSelectButton } from '@tectra-ng/ui/select-button';
import {
  ChangeDetectionStrategy,
  Component,
  Injector,
  computed,
  inject,
  signal,
} from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { Meeting } from '@moss-api/calendar';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxDialogService } from '@tectra-ng/ui/dialog';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxTabItem } from '@tectra-ng/ui/tabs';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import {
  CALENDAR_ALL_TYPES,
  CALENDAR_MONTH_NAME_FORMAT,
  MEETING_TYPE_ICONS,
  MEETING_TYPES,
} from '../../data/calendar.data';
import { CALENDAR_SCOPE } from '../../data/calendar-scope.data';
import { nextWorkday } from '../../functions/next-workday';
import { MeetingDialogComponent } from '../../modals/meeting-dialog/meeting-dialog.component';
import { provideCalendarPageScope } from '../../providers/transloco.provider';
import { CalendarService } from '../../services/calendar.service';
import { MeetingDialogData } from '../../types/meeting-dialog-data.interface';
import { CalendarBookingComponent } from '../calendar-booking/calendar-booking.component';
import { CalendarDayComponent } from '../calendar-day/calendar-day.component';
import { CalendarMonthComponent } from '../calendar-month/calendar-month.component';
import { CalendarSkeletonComponent } from '../calendar-skeleton/calendar-skeleton.component';

@Component({
  selector: 'moss-calendar-page',
  imports: [
    TxSelectButton,
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxButton,
    TxMessage,
    TxMessageActions,
    TxSkeleton,
    TxDatePipe,
    TxPluralFormPipe,
    ErrorMessagePipe,
    CalendarBookingComponent,
    CalendarDayComponent,
    CalendarMonthComponent,
    CalendarSkeletonComponent,
  ],
  providers: [provideCalendarPageScope(), CalendarService],
  templateUrl: './calendar-page.component.html',
  styleUrl: './calendar-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalendarPageComponent {
  private calendarService = inject(CalendarService);
  private txDialogService = inject(TxDialogService);
  private injector = inject(Injector);
  private typeLabels = translateObjectSignal('typeTabs', {}, CALENDAR_SCOPE);
  private filterLabels = translateObjectSignal('filters', {}, CALENDAR_SCOPE);

  protected readonly monthFormat = CALENDAR_MONTH_NAME_FORMAT;
  protected readonly meetings = this.calendarService.meetings;
  protected readonly meetingList = this.calendarService.meetingList;
  protected readonly dayMeetings = this.calendarService.dayMeetings;
  protected readonly monthStart = this.calendarService.monthStart;
  protected readonly selectedDay = this.calendarService.selectedDay;
  protected readonly today = this.calendarService.today;
  protected readonly monthMeetingsCount = this.calendarService.monthMeetingsCount;
  protected readonly isEmpty = this.calendarService.isEmpty;
  protected readonly cancellingId = this.calendarService.cancellingId;
  protected readonly isBookingOpen = signal(false);
  protected readonly bookingDay = signal(this.today);
  protected readonly type = computed(
    () => this.calendarService.filters.value().type ?? CALENDAR_ALL_TYPES,
  );
  protected readonly typeTabs = computed<TxTabItem[]>(() => {
    const labels = this.typeLabels();
    return [
      { value: CALENDAR_ALL_TYPES, label: this.filterLabels()?.['all'] ?? '' },
      ...MEETING_TYPES.map((type) => ({
        value: type,
        label: labels?.[type] ?? '',
        icon: MEETING_TYPE_ICONS[type],
      })),
    ];
  });

  changeType(value: unknown): void {
    this.calendarService.changeType(MEETING_TYPES.find((type) => type === value) ?? null);
  }

  shiftMonth(months: number): void {
    this.calendarService.shiftMonth(months);
  }

  showToday(): void {
    this.calendarService.showToday();
  }

  selectDay(day: Date): void {
    this.calendarService.selectDay(day);
  }

  reloadMeetings(): void {
    this.calendarService.reloadMeetings();
  }

  openBooking(day: Date = this.selectedDay()): void {
    this.bookingDay.set(nextWorkday(day.getTime() < this.today.getTime() ? this.today : day));
    this.isBookingOpen.set(true);
  }

  openMeeting(meeting: Meeting): void {
    const data: MeetingDialogData = { meeting };
    this.txDialogService.open(MeetingDialogComponent, {
      data,
      size: 'medium',
      injector: this.injector,
    });
  }
}
