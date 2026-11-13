import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxMascot } from '@tectra-ng/blocks/mascot';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { TxStatTiles, TxStatTile } from '@tectra-ng/ui/stat-tiles';
import { TxTag } from '@tectra-ng/ui/tag';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { LANDING_STATS } from '../../data/landing.data';
import { MossFeaturesService } from '@moss-pages/shared/config';

@Component({
  selector: 'moss-landing-hero',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxMascot,
    TxButton,
    TxCard,
    TxStatTiles,
    TxStatTile,
    TxTag,
  ],
  templateUrl: './landing-hero.component.html',
  styleUrl: './landing-hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingHeroComponent {
  private txLocaleService = inject(TxLocaleService);
  private mossFeaturesService = inject(MossFeaturesService);

  protected readonly startRoute = this.mossFeaturesService.startRoute;

  protected readonly stats = computed(() => {
    this.txLocaleService.locale();
    return LANDING_STATS.map((stat) => ({
      ...stat,
      formatted: this.txLocaleService.formatNumber(stat.value, stat.format),
    }));
  });
}
