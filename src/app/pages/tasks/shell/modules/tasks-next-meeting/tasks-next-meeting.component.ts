import { ChangeDetectionStrategy, Component, booleanAttribute, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { Meeting } from '@moss-api/calendar';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxAvatar, TxAvatarGroup } from '@tectra-ng/ui/avatar';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { TxCountdown } from '@tectra-ng/ui/countdown';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { TASK_DUE_FORMAT, TASK_MEETING_ENDING_SOON } from '../../data/tasks.data';

@Component({
  selector: 'moss-tasks-next-meeting',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxAvatar,
    TxAvatarGroup,
    TxButton,
    TxCard,
    TxCountdown,
    TxMessage,
    TxMessageActions,
    TxSkeleton,
    TxDatePipe,
  ],
  templateUrl: './tasks-next-meeting.component.html',
  styleUrl: './tasks-next-meeting.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TasksNextMeetingComponent {
  readonly meeting = input.required<Meeting | null>();
  readonly loading = input(false, { transform: booleanAttribute });
  readonly failed = input(false, { transform: booleanAttribute });

  readonly started = output<void>();
  readonly retried = output<void>();

  protected readonly endingSoon = TASK_MEETING_ENDING_SOON;
  protected readonly dateFormat = TASK_DUE_FORMAT;
}
