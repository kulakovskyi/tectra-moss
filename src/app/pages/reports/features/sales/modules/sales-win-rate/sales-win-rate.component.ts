import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  input,
} from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxRadialBar, TxRadialBarItem } from '@tectra-ng/charts/radial-bar';
import { TxCard } from '@tectra-ng/ui/card';
import { SalesRegionWinRate } from '@moss-api/sales-report';
import { SALES_CHART_HEIGHT } from '../../data/sales-report.data';
import { SALES_REPORT_SCOPE } from '../../data/sales-report-scope.data';

@Component({
  selector: 'moss-sales-win-rate',
  imports: [TranslocoDirective, TxRadialBar, TxCard],
  templateUrl: './sales-win-rate.component.html',
  styleUrl: './sales-win-rate.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SalesWinRateComponent {
  private regionTexts = translateObjectSignal('winRate.regions', {}, SALES_REPORT_SCOPE);

  readonly winRates = input.required<SalesRegionWinRate[]>();
  readonly loading = input(false, { transform: booleanAttribute });

  protected readonly height = SALES_CHART_HEIGHT;
  protected readonly items = computed<TxRadialBarItem[]>(() => {
    const regions = this.regionTexts();
    return this.winRates().map((item) => ({
      label: regions?.[item.region] ?? '',
      value: item.won,
      max: item.closed,
    }));
  });
}
