import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import { TxTag } from '@tectra-ng/ui/tag';
import { MossFeaturesService } from '@moss-pages/shared/config';
import { LandingHeroStageComponent } from '../landing-hero-stage/landing-hero-stage.component';

@Component({
  selector: 'moss-landing-hero',
  imports: [RouterLink, TranslocoDirective, TxButton, TxTag, LandingHeroStageComponent],
  templateUrl: './landing-hero.component.html',
  styleUrl: './landing-hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingHeroComponent {
  private mossFeaturesService = inject(MossFeaturesService);

  protected readonly startRoute = this.mossFeaturesService.startRoute;
}
