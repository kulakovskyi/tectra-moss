import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxIcon } from '@tectra-ng/icons';
import { TxCard } from '@tectra-ng/ui/card';
import { TxTimeline, TxTimelineContent, TxTimelineMarker } from '@tectra-ng/ui/timeline';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { DashboardActivity } from '@moss-api/dashboard';
import { DASHBOARD_ACTIVITY_ICONS } from '../../data/dashboard.data';

@Component({
  selector: 'moss-dashboard-activity',
  imports: [
    TranslocoDirective,
    TxIcon,
    TxCard,
    TxTimeline,
    TxTimelineContent,
    TxTimelineMarker,
    TxRelativeTimePipe,
  ],
  templateUrl: './dashboard-activity.component.html',
  styleUrl: './dashboard-activity.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardActivityComponent {
  readonly activity = input.required<DashboardActivity[]>();

  protected readonly icons = DASHBOARD_ACTIVITY_ICONS;
}
