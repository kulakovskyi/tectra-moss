import { ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxMascot } from '@tectra-ng/blocks/mascot';
import { TxPublicHeader, TxPublicHeaderBrand } from '@tectra-ng/blocks/public-header';
import { TxButton } from '@tectra-ng/ui/button';
import { provideNotAuthScope } from '../../providers/transloco.provider';
import { MossFeaturesService } from '@moss-pages/shared/config';

@Component({
  selector: 'moss-not-auth-top-bar',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxPublicHeader,
    TxPublicHeaderBrand,
    TxMascot,
    TxButton,
  ],
  providers: [provideNotAuthScope()],
  templateUrl: './not-auth-top-bar.component.html',
  styleUrl: './not-auth-top-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotAuthTopBarComponent {
  private router = inject(Router);
  private viewportScroller = inject(ViewportScroller);
  private mossFeaturesService = inject(MossFeaturesService);

  protected readonly startRoute = this.mossFeaturesService.startRoute;

  scrollToSection(fragment: string): void {
    if (this.router.url.split('#')[0] === '/') {
      this.viewportScroller.scrollToAnchor(fragment);
    }
  }
}
