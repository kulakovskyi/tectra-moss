import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxPill } from '@tectra-ng/ui/pill';
import { AccountSession } from '@moss-api/account';
import { PROFILE_SESSION_DEVICE_ICONS } from '../../data/profile-sessions.data';

@Component({
  selector: 'moss-session-device',
  imports: [TranslocoDirective, TxIcon, TxPill],
  templateUrl: './session-device.component.html',
  styleUrl: './session-device.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SessionDeviceComponent {
  readonly session = input.required<AccountSession>();

  protected readonly icon = computed(() => PROFILE_SESSION_DEVICE_ICONS[this.session().device]);
}
