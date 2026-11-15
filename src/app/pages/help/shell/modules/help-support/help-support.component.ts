import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { HELP_SUPPORT_EMAIL, HELP_SUPPORT_REPLY_HOURS } from '../../data/help-center.data';

@Component({
  selector: 'moss-help-support',
  imports: [RouterLink, TranslocoDirective, TxButton, TxCard],
  templateUrl: './help-support.component.html',
  styleUrl: './help-support.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HelpSupportComponent {
  protected readonly supportEmail = HELP_SUPPORT_EMAIL;
  protected readonly replyHours = HELP_SUPPORT_REPLY_HOURS;
}
