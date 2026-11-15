import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { COMPANIES_SKELETON_CARDS } from '../../data/companies-list.data';

@Component({
  selector: 'moss-companies-skeleton',
  imports: [TxSkeleton],
  templateUrl: './companies-skeleton.component.html',
  styleUrl: './companies-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class CompaniesSkeletonComponent {
  protected readonly cards = COMPANIES_SKELETON_CARDS;
}
