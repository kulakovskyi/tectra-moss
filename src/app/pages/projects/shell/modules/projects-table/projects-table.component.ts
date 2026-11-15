import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxCard } from '@tectra-ng/ui/card';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { TxTable, TxTableCell, TxTableColumn } from '@tectra-ng/ui/table';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { Project } from '@moss-api/projects';
import {
  PROJECTS_COLUMNS,
  PROJECTS_DATE_ZONE,
  PROJECTS_DAY_FORMAT,
  PROJECTS_HEALTH_ICONS,
  PROJECTS_HEALTH_PROGRESS,
  PROJECTS_HEALTH_TONES,
} from '../../data/projects.data';
import { PROJECTS_SCOPE } from '../../data/projects-scope.data';

@Component({
  selector: 'moss-projects-table',
  imports: [
    TranslocoDirective,
    TxAvatar,
    TxCard,
    TxPill,
    TxProgressBar,
    TxTable,
    TxTableCell,
    TxDatePipe,
  ],
  templateUrl: './projects-table.component.html',
  styleUrl: './projects-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsTableComponent {
  private headers = translateObjectSignal('table.columns', {}, PROJECTS_SCOPE);

  readonly projects = input.required<Project[]>();

  protected readonly healthTones = PROJECTS_HEALTH_TONES;
  protected readonly healthIcons = PROJECTS_HEALTH_ICONS;
  protected readonly healthProgress = PROJECTS_HEALTH_PROGRESS;
  protected readonly dayFormat = PROJECTS_DAY_FORMAT;
  protected readonly dateZone = PROJECTS_DATE_ZONE;
  protected readonly columns = computed<TxTableColumn[]>(() =>
    PROJECTS_COLUMNS.map((column) => ({ ...column, header: this.headers()?.[column.field] ?? '' })),
  );
}
