import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxSteps, TxStepsItem } from '@tectra-ng/ui/stepper';
import { DealStage } from '@moss-api/deals';
import { DEAL_PIPELINE_STAGES, DEAL_STAGE_ICONS } from '@moss-pages/deals/shared/deals-state';
import { DEAL_DETAIL_SCOPE } from '../../data/deal-detail-scope.data';

@Component({
  selector: 'moss-deal-stages',
  imports: [TranslocoDirective, TxSteps],
  templateUrl: './deal-stages.component.html',
  styleUrl: './deal-stages.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DealStagesComponent {
  private stageTexts = translateObjectSignal('stages', {}, DEAL_DETAIL_SCOPE);
  private stageHints = translateObjectSignal('stageHints', {}, DEAL_DETAIL_SCOPE);

  readonly stage = input.required<DealStage>();
  readonly busy = input(false);

  readonly stageSelected = output<DealStage>();

  protected readonly items = computed<TxStepsItem[]>(() => {
    const texts = this.stageTexts();
    const hints = this.stageHints();
    const busy = this.busy();
    return DEAL_PIPELINE_STAGES.map((stage) => ({
      label: texts?.[stage] ?? '',
      description: hints?.[stage] ?? '',
      icon: DEAL_STAGE_ICONS[stage],
      disabled: busy,
      command: () => this.stageSelected.emit(stage),
    }));
  });
  protected readonly activeIndex = computed(() => {
    const stage = this.stage();
    if (stage === DealStage.Won) {
      return DEAL_PIPELINE_STAGES.length;
    }
    return DEAL_PIPELINE_STAGES.indexOf(stage);
  });
}
