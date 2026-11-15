import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TxSkeletonTable } from '@tectra-ng/ui/skeleton';
import { AUDIT_LOG_PAGE_SIZE, AUDIT_LOG_SKELETON_COLUMNS } from '../../data/audit-log.data';

@Component({
  selector: 'moss-audit-log-skeleton',
  imports: [TxSkeletonTable],
  templateUrl: './audit-log-skeleton.component.html',
  styleUrl: './audit-log-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class AuditLogSkeletonComponent {
  readonly rows = input(AUDIT_LOG_PAGE_SIZE);

  protected readonly columns = AUDIT_LOG_SKELETON_COLUMNS;
}
