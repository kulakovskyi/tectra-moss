import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxHighlightText } from '@tectra-ng/ui/highlight-text';
import { TxPill } from '@tectra-ng/ui/pill';
import { WorkspaceUser } from '@moss-api/users';

@Component({
  selector: 'moss-user-identity',
  imports: [TranslocoDirective, TxAvatar, TxHighlightText, TxPill],
  templateUrl: './user-identity.component.html',
  styleUrl: './user-identity.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserIdentityComponent {
  readonly user = input.required<WorkspaceUser>();
  readonly search = input('');
  readonly currentUserId = input<string | null>(null);

  protected readonly isYou = computed(() => this.user().id === this.currentUserId());
}
