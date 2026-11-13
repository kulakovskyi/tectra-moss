import { ViewportScroller } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  afterEveryRender,
  inject,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { provideLandingScope } from '../../providers/transloco.provider';
import { LandingHeroComponent } from '../landing-hero/landing-hero.component';
import { LandingFeaturesComponent } from '../landing-features/landing-features.component';
import { LandingShowcaseComponent } from '../landing-showcase/landing-showcase.component';
import { LandingStepsComponent } from '../landing-steps/landing-steps.component';
import { LandingPricingComponent } from '../landing-pricing/landing-pricing.component';
import { LandingFaqComponent } from '../landing-faq/landing-faq.component';
import { LandingCtaComponent } from '../landing-cta/landing-cta.component';

@Component({
  selector: 'moss-landing-page',
  imports: [
    LandingHeroComponent,
    LandingFeaturesComponent,
    LandingShowcaseComponent,
    LandingStepsComponent,
    LandingPricingComponent,
    LandingFaqComponent,
    LandingCtaComponent,
  ],
  providers: [provideLandingScope()],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingPageComponent {
  private activatedRoute = inject(ActivatedRoute);
  private viewportScroller = inject(ViewportScroller);
  private document = inject(DOCUMENT);

  private readonly fragment = this.activatedRoute.snapshot.fragment;
  private readonly scrollToFragment = afterEveryRender(() => {
    if (!this.fragment) {
      this.scrollToFragment.destroy();
      return;
    }
    const fragment = this.fragment;
    if (this.document.getElementById(fragment)) {
      this.scrollToFragment.destroy();
      void this.document.fonts.ready.then(() => this.viewportScroller.scrollToAnchor(fragment));
    }
  });
}
