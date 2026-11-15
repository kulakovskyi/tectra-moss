import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';

@Component({
  selector: 'moss-security-skeleton',
  imports: [TxSkeleton],
  templateUrl: './security-skeleton.component.html',
  styleUrl: './security-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class SecuritySkeletonComponent {}
