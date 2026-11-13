import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxInView } from '@tectra-ng/utils/in-view';
import { TxIcon } from '@tectra-ng/icons';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { TxTag } from '@tectra-ng/ui/tag';
import { LANDING_PLANS } from '../../data/landing.data';
import { MossFeaturesService } from '@moss-pages/shared/config';

@Component({
  selector: 'moss-landing-pricing',
  imports: [TxInView, RouterLink, TranslocoDirective, TxIcon, TxButton, TxCard, TxTag],
  templateUrl: './landing-pricing.component.html',
  styleUrl: './landing-pricing.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingPricingComponent {
  private mossFeaturesService = inject(MossFeaturesService);

  protected readonly startRoute = this.mossFeaturesService.startRoute;

  protected readonly plans = LANDING_PLANS;
}
