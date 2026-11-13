import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxInView } from '@tectra-ng/utils/in-view';
import { TxIcon } from '@tectra-ng/icons';
import { TxCard } from '@tectra-ng/ui/card';
import { LANDING_FEATURES } from '../../data/landing.data';

@Component({
  selector: 'moss-landing-features',
  imports: [TranslocoDirective, TxInView, TxIcon, TxCard],
  templateUrl: './landing-features.component.html',
  styleUrl: './landing-features.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingFeaturesComponent {
  protected readonly features = LANDING_FEATURES;
}
