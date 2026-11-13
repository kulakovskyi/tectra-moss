import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxInView } from '@tectra-ng/utils/in-view';
import { TxCard } from '@tectra-ng/ui/card';
import { LANDING_STEPS } from '../../data/landing.data';

@Component({
  selector: 'moss-landing-steps',
  imports: [TranslocoDirective, TxInView, TxCard],
  templateUrl: './landing-steps.component.html',
  styleUrl: './landing-steps.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingStepsComponent {
  protected readonly steps = LANDING_STEPS;
}
