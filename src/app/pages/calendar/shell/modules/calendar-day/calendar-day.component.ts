import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { Meeting, MeetingStatus } from '@moss-api/calendar';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxIcon } from '@tectra-ng/icons';
import { TxAvatar, TxAvatarGroup } from '@tectra-ng/ui/avatar';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxTimeline, TxTimelineContent, TxTimelineMarker } from '@tectra-ng/ui/timeline';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import {
  CALENDAR_DAY_FORMAT,
  CALENDAR_TIME_FORMAT,
  MEETING_TYPE_ICONS,
} from '../../data/calendar.data';

@Component({
  selector: 'moss-calendar-day',
  imports: [
    TranslocoDirective,
    TxEmptyState,
    TxIcon,
    TxAvatar,
    TxAvatarGroup,
    TxButton,
    TxCard,
    TxPill,
    TxTimeline,
    TxTimelineContent,
    TxTimelineMarker,
    TxDatePipe,
    TxPluralFormPipe,
  ],
  templateUrl: './calendar-day.component.html',
  styleUrl: './calendar-day.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalendarDayComponent {
  readonly day = input.required<Date>();
  readonly meetings = input.required<Meeting[]>();

  readonly meetingOpened = output<Meeting>();
  readonly bookingOpened = output<void>();

  protected readonly MeetingStatus = MeetingStatus;
  protected readonly dayFormat = CALENDAR_DAY_FORMAT;
  protected readonly timeFormat = CALENDAR_TIME_FORMAT;
  protected readonly typeIcons = MEETING_TYPE_ICONS;
}
