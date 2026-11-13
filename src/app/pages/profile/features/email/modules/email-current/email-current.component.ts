import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxPill } from '@tectra-ng/ui/pill';
import { EMAIL_USAGES } from '../../data/profile-email.data';
import { MossDatePipe } from '@moss-pages/shared/i18n';

@Component({
  selector: 'moss-email-current',
  imports: [MossDatePipe, TranslocoDirective, TxIcon, TxPill],
  templateUrl: './email-current.component.html',
  styleUrl: './email-current.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmailCurrentComponent {
  protected readonly usages = EMAIL_USAGES;

  readonly email = input.required<string>();
  readonly verifiedAt = input<string | null>(null);
}
