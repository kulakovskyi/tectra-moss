import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { ONBOARDING_SKELETON_STEPS } from '../../data/onboarding.data';

@Component({
  selector: 'moss-onboarding-skeleton',
  imports: [TxSkeleton],
  templateUrl: './onboarding-skeleton.component.html',
  styleUrl: './onboarding-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class OnboardingSkeletonComponent {
  protected readonly steps = ONBOARDING_SKELETON_STEPS;
}
