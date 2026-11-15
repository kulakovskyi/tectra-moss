import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { PROJECTS_SKELETON_TILES } from '../../data/projects.data';

@Component({
  selector: 'moss-projects-skeleton',
  imports: [TxSkeleton],
  templateUrl: './projects-skeleton.component.html',
  styleUrl: './projects-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class ProjectsSkeletonComponent {
  protected readonly tiles = PROJECTS_SKELETON_TILES;
}
