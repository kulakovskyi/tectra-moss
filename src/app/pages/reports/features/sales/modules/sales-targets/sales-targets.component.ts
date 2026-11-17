import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  input,
} from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxChartValueFormat } from '@tectra-ng/charts/core';
import { TxBulletChart, TxBulletItem } from '@tectra-ng/charts/bullet';
import { TxCard } from '@tectra-ng/ui/card';
import { SalesRepResult } from '@moss-api/sales-report';
import { SALES_CHART_HEIGHT } from '../../data/sales-report.data';

@Component({
  selector: 'moss-sales-targets',
  imports: [TranslocoDirective, TxBulletChart, TxCard],
  templateUrl: './sales-targets.component.html',
  styleUrl: './sales-targets.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SalesTargetsComponent {
  readonly reps = input.required<SalesRepResult[]>();
  readonly currency = input.required<string>();
  readonly loading = input(false, { transform: booleanAttribute });

  protected readonly height = SALES_CHART_HEIGHT;
  protected readonly items = computed<TxBulletItem[]>(() =>
    this.reps().map((rep) => ({
      label: rep.name,
      value: rep.won,
      target: rep.target,
      ranges: rep.ranges,
    })),
  );
  protected readonly valueFormat = computed<TxChartValueFormat>(() => ({
    currency: this.currency(),
    currencyDisplay: 'narrowSymbol',
  }));
}
