import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { Deal } from '@moss-api/deals';

@Component({
  selector: 'moss-deal-card',
  imports: [RouterLink, TranslocoDirective, TxAmount, TxAvatar, TxDatePipe],
  templateUrl: './deal-card.component.html',
  styleUrl: './deal-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.is-moving]': 'moving()' },
})
export class DealCardComponent {
  readonly deal = input.required<Deal>();
  readonly moving = input(false);
}
