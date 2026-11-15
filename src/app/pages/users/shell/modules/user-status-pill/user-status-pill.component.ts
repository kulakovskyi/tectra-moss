import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxPill } from '@tectra-ng/ui/pill';
import { UserStatus } from '@moss-api/users';
import { USER_STATUS_ICONS, USER_STATUS_TONES } from '../../data/users-page.data';

@Component({
  selector: 'moss-user-status-pill',
  imports: [TranslocoDirective, TxPill],
  templateUrl: './user-status-pill.component.html',
  styleUrl: './user-status-pill.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserStatusPillComponent {
  readonly status = input.required<UserStatus>();

  protected readonly tone = computed(() => USER_STATUS_TONES[this.status()]);
  protected readonly icon = computed(() => USER_STATUS_ICONS[this.status()]);
}
