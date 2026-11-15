import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';

@Component({
  selector: 'moss-calendar-skeleton',
  imports: [TxSkeleton],
  templateUrl: './calendar-skeleton.component.html',
  styleUrl: './calendar-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class CalendarSkeletonComponent {}
