import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxCard } from '@tectra-ng/ui/card';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxProgressBar, TxProgressBarSeverity } from '@tectra-ng/ui/progress-bar';
import { TxDatePipe } from '@tectra-ng/utils/date';
import {
  PROJECTS_DATE_ZONE,
  PROJECTS_DAY_FORMAT,
  PROJECTS_HEALTH_ICONS,
  PROJECTS_HEALTH_PROGRESS,
  PROJECTS_HEALTH_TONES,
} from '../../data/projects.data';
import { ProjectTaskView } from '../../types/project-task-view.interface';

@Component({
  selector: 'moss-projects-task',
  imports: [TranslocoDirective, TxAvatar, TxCard, TxPill, TxProgressBar, TxDatePipe],
  templateUrl: './projects-task.component.html',
  styleUrl: './projects-task.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsTaskComponent {
  readonly view = input.required<ProjectTaskView>();

  protected readonly healthTones = PROJECTS_HEALTH_TONES;
  protected readonly healthIcons = PROJECTS_HEALTH_ICONS;
  protected readonly progressSeverity = computed<TxProgressBarSeverity>(() =>
    (this.view().task.progress ?? 0) >= 100
      ? 'success'
      : PROJECTS_HEALTH_PROGRESS[this.view().project.health],
  );
  protected readonly dayFormat = PROJECTS_DAY_FORMAT;
  protected readonly dateZone = PROJECTS_DATE_ZONE;
}
