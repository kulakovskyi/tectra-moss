import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
} from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxBulletChart, TxBulletItem } from '@tectra-ng/charts/bullet';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxCard } from '@tectra-ng/ui/card';
import { SalesRepResult } from '@moss-api/sales-report';
import { chartMoneyFormat } from '@moss-pages/shared/charts';
import { SALES_CHART_HEIGHT } from '../../data/sales-report.data';

@Component({
  selector: 'moss-sales-targets',
  imports: [TranslocoDirective, TxBulletChart, TxCard],
  templateUrl: './sales-targets.component.html',
  styleUrl: './sales-targets.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SalesTargetsComponent {
  private txLocaleService = inject(TxLocaleService);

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
  protected readonly valueFormat = computed(() =>
    chartMoneyFormat(this.txLocaleService.locale().intl, this.currency()),
  );
}
