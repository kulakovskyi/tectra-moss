import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxCard } from '@tectra-ng/ui/card';
import {
  TxStep,
  TxStepItem,
  TxStepPanel,
  TxStepPanelContent,
  TxStepValue,
  TxStepper,
} from '@tectra-ng/ui/stepper';
import { OnboardingStep, OnboardingStepId } from '@moss-api/onboarding';
import { toOnboardingStepMap } from '../../functions/to-onboarding-step-map';
import { OnboardingStepPanelComponent } from '../onboarding-step-panel/onboarding-step-panel.component';
import { OnboardingStepTitleComponent } from '../onboarding-step-title/onboarding-step-title.component';

@Component({
  selector: 'moss-onboarding-steps',
  imports: [
    TranslocoDirective,
    TxCard,
    TxStep,
    TxStepItem,
    TxStepPanel,
    TxStepPanelContent,
    TxStepper,
    OnboardingStepPanelComponent,
    OnboardingStepTitleComponent,
  ],
  templateUrl: './onboarding-steps.component.html',
  styleUrl: './onboarding-steps.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OnboardingStepsComponent {
  readonly steps = input.required<OnboardingStep[]>();
  readonly active = input<TxStepValue | undefined>();
  readonly updatingId = input<string | null>(null);

  readonly activeChange = output<TxStepValue | undefined>();
  readonly toggled = output<OnboardingStep>();

  protected readonly stepIds = OnboardingStepId;
  protected readonly stepById = computed(() => toOnboardingStepMap(this.steps()));
}
