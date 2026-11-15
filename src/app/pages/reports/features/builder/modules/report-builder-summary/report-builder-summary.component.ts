import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxStatTile, TxStatTiles } from '@tectra-ng/ui/stat-tiles';
import { TxNumberPipe } from '@tectra-ng/utils/number';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { ReportMetric, ReportResult } from '@moss-api/report-builder';
import {
  REPORT_COUNT_FORMAT,
  REPORT_METRIC_ICONS,
  REPORT_SHARE_FORMAT,
} from '../../data/report-builder.data';
import { REPORT_BUILDER_SCOPE } from '../../data/report-builder-scope.data';
import { reportSegmentNames } from '../../functions/report-segment-names';
import { ReportSegmentTotal } from '../../types/report-segment-total.interface';

@Component({
  selector: 'moss-report-builder-summary',
  imports: [TranslocoDirective, TxStatTile, TxStatTiles, TxNumberPipe, TxPluralFormPipe],
  templateUrl: './report-builder-summary.component.html',
  styleUrl: './report-builder-summary.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportBuilderSummaryComponent {
  private segmentLabels = translateObjectSignal('segments', {}, REPORT_BUILDER_SCOPE);

  readonly result = input.required<ReportResult>();

  protected readonly shareFormat = REPORT_SHARE_FORMAT;
  protected readonly icon = computed(() => REPORT_METRIC_ICONS[this.result().metric]);
  protected readonly format = computed<Intl.NumberFormatOptions>(() =>
    this.result().metric === ReportMetric.Revenue
      ? {
          style: 'currency',
          currency: this.result().currency,
          currencyDisplay: 'narrowSymbol',
          maximumFractionDigits: 0,
        }
      : REPORT_COUNT_FORMAT,
  );
  protected readonly totals = computed<ReportSegmentTotal[]>(() => {
    const names = reportSegmentNames(this.result(), this.segmentLabels());
    return this.result().segments.map((segment, index) => ({
      key: segment.key,
      label: names[index],
      total: segment.values.reduce((sum, value) => sum + value, 0),
    }));
  });
  protected readonly total = computed(() =>
    this.totals().reduce((sum, segment) => sum + segment.total, 0),
  );
  protected readonly top = computed(() =>
    this.totals().reduce<ReportSegmentTotal | null>(
      (best, segment) => (!best || segment.total > best.total ? segment : best),
      null,
    ),
  );
  protected readonly topShare = computed(
    () => (this.top()?.total ?? 0) / Math.max(1, this.total()),
  );
  protected readonly average = computed(
    () => this.total() / Math.max(1, this.result().periods.length),
  );
}
