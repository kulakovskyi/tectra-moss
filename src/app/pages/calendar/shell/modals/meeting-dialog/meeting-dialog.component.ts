import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { MeetingStatus } from '@moss-api/calendar';
import { TxIcon } from '@tectra-ng/icons';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxButton } from '@tectra-ng/ui/button';
import { TxConfirmService } from '@tectra-ng/ui/confirm';
import {
  TxDialogClose,
  TxDialogContent,
  TxDialogFooter,
  TxDialogHeader,
  injectDialogData,
  injectDialogRef,
} from '@tectra-ng/ui/dialog';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { firstValueFrom } from 'rxjs';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import {
  CALENDAR_DATE_FORMAT,
  CALENDAR_TIME_FORMAT,
  MEETING_TYPE_ICONS,
} from '../../data/calendar.data';
import { provideCalendarPageScope } from '../../providers/transloco.provider';
import { CalendarService } from '../../services/calendar.service';
import { MeetingDialogData } from '../../types/meeting-dialog-data.interface';

@Component({
  selector: 'moss-meeting-dialog',
  imports: [
    TranslocoDirective,
    TxIcon,
    TxAvatar,
    TxButton,
    TxDialogClose,
    TxDialogContent,
    TxDialogFooter,
    TxDialogHeader,
    TxPill,
    TxDatePipe,
  ],
  providers: [provideCalendarPageScope()],
  templateUrl: './meeting-dialog.component.html',
  styleUrl: './meeting-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MeetingDialogComponent {
  private calendarService = inject(CalendarService);
  private txConfirmService = inject(TxConfirmService);
  private translocoService = inject(TranslocoService);
  private dialogRef = injectDialogRef();

  protected readonly meeting = injectDialogData<MeetingDialogData>().meeting;
  protected readonly MeetingStatus = MeetingStatus;
  protected readonly dateFormat = CALENDAR_DATE_FORMAT;
  protected readonly timeFormat = CALENDAR_TIME_FORMAT;
  protected readonly typeIcons = MEETING_TYPE_ICONS;
  protected readonly cancellingId = this.calendarService.cancellingId;
  protected readonly canCancel = computed(
    () =>
      this.meeting.status === MeetingStatus.Scheduled &&
      Date.parse(this.meeting.endsAt) > Date.now(),
  );

  confirmCancel(): void {
    void this.txConfirmService.dialog({
      title: this.translate('confirmCancel.title', { title: this.meeting.title }),
      message: this.translate('confirmCancel.message'),
      severity: 'danger',
      acceptLabel: this.translate('actions.cancelMeeting'),
      rejectLabel: this.translate('actions.keep'),
      accept: async () => {
        await firstValueFrom(this.calendarService.cancelMeeting(this.meeting.id));
        void this.dialogRef.close();
      },
    });
  }

  private translate(key: string, params: Record<string, string> = {}): string {
    return this.translocoService.translate(`${MossTranslationScope.CalendarPage}.${key}`, params);
  }
}
