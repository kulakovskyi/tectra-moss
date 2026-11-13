import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxTag } from '@tectra-ng/ui/tag';
import { LANDING_TASKS } from '../../data/landing.data';

@Component({
  selector: 'moss-landing-tasks-vignette',
  imports: [TranslocoDirective, TxIcon, TxTag],
  templateUrl: './landing-tasks-vignette.component.html',
  styleUrl: './landing-tasks-vignette.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', '[class.is-active]': 'active()' },
})
export class LandingTasksVignetteComponent {
  readonly active = input(false);

  protected readonly tasks = LANDING_TASKS;
}
