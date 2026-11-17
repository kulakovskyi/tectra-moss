import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  input,
} from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxSegmentedBar, TxSegmentedBarItem } from '@tectra-ng/charts/segmented-bar';
import { TxCard } from '@tectra-ng/ui/card';
import { TxNumberPipe } from '@tectra-ng/utils/number';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { PipelineDealSizeCount } from '@moss-api/pipeline-report';
import { PIPELINE_DEAL_SIZE_TONES } from '../../data/pipeline-report.data';
import { PIPELINE_REPORT_SCOPE } from '../../data/pipeline-report-scope.data';

@Component({
  selector: 'moss-pipeline-deal-mix',
  imports: [TranslocoDirective, TxSegmentedBar, TxCard, TxNumberPipe, TxPluralFormPipe],
  templateUrl: './pipeline-deal-mix.component.html',
  styleUrl: './pipeline-deal-mix.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PipelineDealMixComponent {
  private sizeTexts = translateObjectSignal('dealMix.sizes', {}, PIPELINE_REPORT_SCOPE);

  readonly dealSizes = input.required<PipelineDealSizeCount[]>();
  readonly loading = input(false, { transform: booleanAttribute });

  protected readonly items = computed<TxSegmentedBarItem[]>(() => {
    const texts = this.sizeTexts();
    return this.dealSizes().map((item) => ({
      key: item.size,
      label: texts?.[item.size] ?? '',
      value: item.deals,
      tone: PIPELINE_DEAL_SIZE_TONES[item.size],
    }));
  });
  protected readonly total = computed(() =>
    this.dealSizes().reduce((sum, item) => sum + item.deals, 0),
  );
}
