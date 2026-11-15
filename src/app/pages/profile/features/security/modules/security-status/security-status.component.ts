import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxButton } from '@tectra-ng/ui/button';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { TwoFactorStatus } from '@moss-api/account';
import { SECURITY_BACKUP_CODES_LOW } from '../../data/profile-security.data';

@Component({
  selector: 'moss-security-status',
  imports: [TranslocoDirective, TxIcon, TxButton, TxPill, TxDatePipe],
  templateUrl: './security-status.component.html',
  styleUrl: './security-status.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SecurityStatusComponent {
  readonly status = input.required<TwoFactorStatus>();
  readonly showActions = input(true);
  readonly isStarting = input(false);
  readonly isRegenerating = input(false);
  readonly isDisabling = input(false);

  readonly setupRequested = output();
  readonly regenerateRequested = output();
  readonly disableRequested = output();

  protected readonly isLow = computed(
    () => this.status().backupCodesLeft <= SECURITY_BACKUP_CODES_LOW,
  );
}
