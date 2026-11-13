import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxInView } from '@tectra-ng/utils/in-view';
import { LANDING_SHOWCASE } from '../../data/landing.data';
import { LandingPipelineVignetteComponent } from '../landing-pipeline-vignette/landing-pipeline-vignette.component';
import { LandingRevenueVignetteComponent } from '../landing-revenue-vignette/landing-revenue-vignette.component';
import { LandingTasksVignetteComponent } from '../landing-tasks-vignette/landing-tasks-vignette.component';

@Component({
  selector: 'moss-landing-showcase',
  imports: [
    TranslocoDirective,
    TxIcon,
    TxInView,
    LandingPipelineVignetteComponent,
    LandingRevenueVignetteComponent,
    LandingTasksVignetteComponent,
  ],
  templateUrl: './landing-showcase.component.html',
  styleUrl: './landing-showcase.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingShowcaseComponent {
  protected readonly rows = LANDING_SHOWCASE;
}
