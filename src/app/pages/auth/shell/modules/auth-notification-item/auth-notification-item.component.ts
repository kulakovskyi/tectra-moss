import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { UserNotification } from '@moss-api/notifications';

@Component({
  selector: 'moss-auth-notification-item',
  imports: [RouterLink, TranslocoDirective, TxRelativeTimePipe],
  templateUrl: './auth-notification-item.component.html',
  styleUrl: './auth-notification-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthNotificationItemComponent {
  readonly notification = input.required<UserNotification>();

  readonly opened = output<UserNotification>();
}
