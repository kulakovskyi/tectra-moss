import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';

@Component({
  selector: 'moss-password-status',
  imports: [TranslocoDirective, TxIcon, TxPill, TxRelativeTimePipe],
  templateUrl: './password-status.component.html',
  styleUrl: './password-status.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PasswordStatusComponent {
  readonly changedAt = input<string | null>(null);
  readonly twoFactorEnabled = input(false);
}
