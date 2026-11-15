import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';

@Component({
  selector: 'moss-appearance-skeleton',
  imports: [TxSkeleton],
  templateUrl: './appearance-skeleton.component.html',
  styleUrl: './appearance-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class AppearanceSkeletonComponent {}
