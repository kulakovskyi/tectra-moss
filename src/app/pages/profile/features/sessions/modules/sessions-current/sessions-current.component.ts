import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxCountry } from '@tectra-ng/ui/country';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { AccountSession } from '@moss-api/account';
import { PROFILE_SESSION_DEVICE_ICONS } from '../../data/profile-sessions.data';

@Component({
  selector: 'moss-sessions-current',
  imports: [TranslocoDirective, TxIcon, TxCountry, TxPill, TxRelativeTimePipe],
  templateUrl: './sessions-current.component.html',
  styleUrl: './sessions-current.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SessionsCurrentComponent {
  readonly session = input.required<AccountSession>();

  protected readonly icon = computed(() => PROFILE_SESSION_DEVICE_ICONS[this.session().device]);
}
