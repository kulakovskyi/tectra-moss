import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxInView } from '@tectra-ng/utils/in-view';
import { TxMascot } from '@tectra-ng/blocks/mascot';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { MossFeaturesService } from '@moss-pages/shared/config';

@Component({
  selector: 'moss-landing-cta',
  imports: [TxInView, RouterLink, TranslocoDirective, TxMascot, TxButton, TxCard],
  templateUrl: './landing-cta.component.html',
  styleUrl: './landing-cta.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingCtaComponent {
  private mossFeaturesService = inject(MossFeaturesService);

  protected readonly startRoute = this.mossFeaturesService.startRoute;
}
