import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { LANDING_REVENUE, LANDING_REVENUE_TOTAL } from '../../data/landing.data';

@Component({
  selector: 'moss-landing-revenue-vignette',
  imports: [TranslocoDirective],
  templateUrl: './landing-revenue-vignette.component.html',
  styleUrl: './landing-revenue-vignette.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', '[class.is-active]': 'active()' },
})
export class LandingRevenueVignetteComponent {
  private txLocaleService = inject(TxLocaleService);

  readonly active = input(false);

  protected readonly total = computed(() => {
    this.txLocaleService.locale();
    return this.txLocaleService.formatNumber(LANDING_REVENUE_TOTAL, {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    });
  });

  protected readonly months = computed(() => {
    const names = this.txLocaleService.monthNames('short');
    return LANDING_REVENUE.map((item, index) => ({
      ...item,
      index,
      name: names[item.month],
      last: index === LANDING_REVENUE.length - 1,
    }));
  });
}
