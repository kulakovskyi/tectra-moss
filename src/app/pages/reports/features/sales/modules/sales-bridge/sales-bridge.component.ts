import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
} from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxChartValueFormat } from '@tectra-ng/charts/core';
import { TxWaterfallChart, TxWaterfallItem } from '@tectra-ng/charts/waterfall';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxCard } from '@tectra-ng/ui/card';
import { SalesBridge } from '@moss-api/sales-report';
import {
  SALES_BRIDGE_LABEL_FORMAT,
  SALES_BRIDGE_TITLE_FORMAT,
  SALES_CHART_HEIGHT,
} from '../../data/sales-report.data';
import { SALES_REPORT_SCOPE } from '../../data/sales-report-scope.data';
import { formatDate } from '../../functions/format-date';

@Component({
  selector: 'moss-sales-bridge',
  imports: [TranslocoDirective, TxWaterfallChart, TxCard],
  templateUrl: './sales-bridge.component.html',
  styleUrl: './sales-bridge.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SalesBridgeComponent {
  private txLocaleService = inject(TxLocaleService);

  private stepTexts = translateObjectSignal('bridge.steps', {}, SALES_REPORT_SCOPE);

  readonly bridge = input.required<SalesBridge>();
  readonly currency = input.required<string>();
  readonly loading = input(false, { transform: booleanAttribute });

  protected readonly height = SALES_CHART_HEIGHT;
  protected readonly range = computed(() =>
    new Intl.DateTimeFormat(
      this.txLocaleService.locale().intl,
      SALES_BRIDGE_TITLE_FORMAT,
    ).formatRange(new Date(this.bridge().from), new Date(this.bridge().to)),
  );
  protected readonly items = computed<TxWaterfallItem[]>(() => {
    const intl = this.txLocaleService.locale().intl;
    const steps = this.stepTexts();
    const bridge = this.bridge();
    return [
      {
        label: formatDate(bridge.from, intl, SALES_BRIDGE_LABEL_FORMAT),
        value: bridge.start,
        total: true,
      },
      ...bridge.changes.map((change) => ({
        label: steps?.[change.step] ?? '',
        value: change.value,
      })),
      { label: formatDate(bridge.to, intl, SALES_BRIDGE_LABEL_FORMAT), total: true },
    ];
  });
  protected readonly valueFormat = computed<TxChartValueFormat>(() => ({
    currency: this.currency(),
    currencyDisplay: 'narrowSymbol',
  }));
}
