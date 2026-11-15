import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { COMPANY_DETAIL_SKELETON_ROWS } from '../../data/company-detail.data';

@Component({
  selector: 'moss-company-detail-skeleton',
  imports: [TxSkeleton],
  templateUrl: './company-detail-skeleton.component.html',
  styleUrl: './company-detail-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class CompanyDetailSkeletonComponent {
  protected readonly rows = COMPANY_DETAIL_SKELETON_ROWS;
}
