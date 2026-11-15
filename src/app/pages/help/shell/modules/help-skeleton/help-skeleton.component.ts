import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { HELP_SKELETON_ARTICLES, HELP_SKELETON_CATEGORIES } from '../../data/help-center.data';

@Component({
  selector: 'moss-help-skeleton',
  imports: [TxSkeleton],
  templateUrl: './help-skeleton.component.html',
  styleUrl: './help-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class HelpSkeletonComponent {
  protected readonly articles = HELP_SKELETON_ARTICLES;
  protected readonly categories = HELP_SKELETON_CATEGORIES;
}
