import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxPill, TxPillTone } from '@tectra-ng/ui/pill';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { Deal, DealStage } from '@moss-api/deals';
import { DEAL_STAGE_TONES } from '@moss-pages/deals/shared/deals-state';

@Component({
  selector: 'moss-deal-summary',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxAmount,
    TxAvatar,
    TxPill,
    TxDatePipe,
    TxRelativeTimePipe,
  ],
  templateUrl: './deal-summary.component.html',
  styleUrl: './deal-summary.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DealSummaryComponent {
  readonly deal = input.required<Deal>();

  protected readonly stageTones: Record<DealStage, TxPillTone> = DEAL_STAGE_TONES;
}
