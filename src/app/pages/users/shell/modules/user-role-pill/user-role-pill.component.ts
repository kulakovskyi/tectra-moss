import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxPill } from '@tectra-ng/ui/pill';
import { MossRole } from '@moss-api/auth';
import { USER_ROLE_ICONS, USER_ROLE_TONES } from '../../data/users-page.data';

@Component({
  selector: 'moss-user-role-pill',
  imports: [TranslocoDirective, TxPill],
  templateUrl: './user-role-pill.component.html',
  styleUrl: './user-role-pill.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserRolePillComponent {
  readonly role = input.required<MossRole>();

  protected readonly tone = computed(() => USER_ROLE_TONES[this.role()]);
  protected readonly icon = computed(() => USER_ROLE_ICONS[this.role()]);
}
