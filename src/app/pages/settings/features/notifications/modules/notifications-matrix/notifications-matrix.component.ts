import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { FormGroup, FormRecord, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxToggleSwitch } from '@tectra-ng/ui/toggle-switch';
import { NotificationChannel, NotificationEvent } from '@moss-api/settings';
import {
  NOTIFICATION_CHANNEL_ICONS,
  NOTIFICATION_CHANNELS,
  NOTIFICATION_EVENT_ICONS,
} from '../../data/settings-notifications.data';
import { NotificationChannelToggle } from '../../types/notification-channel-toggle.interface';
import { NotificationRuleControls } from '../../types/notification-rule-controls.interface';

@Component({
  selector: 'moss-notifications-matrix',
  imports: [FormsModule, ReactiveFormsModule, TranslocoDirective, TxIcon, TxToggleSwitch],
  templateUrl: './notifications-matrix.component.html',
  styleUrl: './notifications-matrix.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotificationsMatrixComponent {
  readonly form = input.required<FormRecord<FormGroup<NotificationRuleControls>>>();
  readonly events = input.required<NotificationEvent[]>();
  readonly channelState = input.required<Record<NotificationChannel, boolean>>();
  readonly channelToggled = output<NotificationChannelToggle>();

  protected readonly channels = NOTIFICATION_CHANNELS;
  protected readonly channelIcons = NOTIFICATION_CHANNEL_ICONS;
  protected readonly eventIcons = NOTIFICATION_EVENT_ICONS;

  toggleChannel(channel: NotificationChannel, enabled: boolean): void {
    this.channelToggled.emit({ channel, enabled });
  }
}
