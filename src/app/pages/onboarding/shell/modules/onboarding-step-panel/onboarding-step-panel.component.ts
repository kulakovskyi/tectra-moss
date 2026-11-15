import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import { TX_DATE_STYLES, TxDatePipe } from '@tectra-ng/utils/date';
import { OnboardingStep } from '@moss-api/onboarding';
import { ONBOARDING_STEP_GUIDES } from '../../data/onboarding.data';

@Component({
  selector: 'moss-onboarding-step-panel',
  imports: [RouterLink, TranslocoDirective, TxButton, TxDatePipe],
  templateUrl: './onboarding-step-panel.component.html',
  styleUrl: './onboarding-step-panel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OnboardingStepPanelComponent {
  readonly step = input.required<OnboardingStep>();
  readonly updatingId = input<string | null>(null);

  readonly toggled = output<OnboardingStep>();

  protected readonly TX_DATE_STYLES = TX_DATE_STYLES;
  protected readonly guide = computed(() => ONBOARDING_STEP_GUIDES[this.step().id]);
}
