import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxTag } from '@tectra-ng/ui/tag';
import { OnboardingStep } from '@moss-api/onboarding';

@Component({
  selector: 'moss-onboarding-step-title',
  imports: [TranslocoDirective, TxTag],
  templateUrl: './onboarding-step-title.component.html',
  styleUrl: './onboarding-step-title.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OnboardingStepTitleComponent {
  readonly step = input.required<OnboardingStep>();
}
