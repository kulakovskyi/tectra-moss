import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { EMAIL_USAGES } from '../../data/profile-email.data';

@Component({
  selector: 'moss-email-current',
  imports: [TranslocoDirective, TxIcon, TxPill, TxDatePipe],
  templateUrl: './email-current.component.html',
  styleUrl: './email-current.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmailCurrentComponent {
  protected readonly usages = EMAIL_USAGES;

  readonly email = input.required<string>();
  readonly verifiedAt = input<string | null>(null);
}
