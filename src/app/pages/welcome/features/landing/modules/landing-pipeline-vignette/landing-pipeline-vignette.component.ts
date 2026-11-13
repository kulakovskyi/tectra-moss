import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { LANDING_PIPELINE } from '../../data/landing.data';

@Component({
  selector: 'moss-landing-pipeline-vignette',
  imports: [TranslocoDirective],
  templateUrl: './landing-pipeline-vignette.component.html',
  styleUrl: './landing-pipeline-vignette.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', '[class.is-active]': 'active()' },
})
export class LandingPipelineVignetteComponent {
  private txLocaleService = inject(TxLocaleService);

  readonly active = input(false);

  protected readonly stages = computed(() => {
    this.txLocaleService.locale();
    let order = 0;
    return LANDING_PIPELINE.map((stage) => ({
      key: stage.key,
      deals: stage.deals.map((deal) => ({
        ...deal,
        order: order++,
        formatted: this.txLocaleService.formatNumber(deal.amount, {
          style: 'currency',
          currency: 'USD',
          notation: 'compact',
          maximumFractionDigits: 1,
        }),
      })),
    }));
  });
}
