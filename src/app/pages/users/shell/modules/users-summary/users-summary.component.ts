import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxStatTile, TxStatTiles } from '@tectra-ng/ui/stat-tiles';
import { TxNumberPipe } from '@tectra-ng/utils/number';
import { UsersSummary } from '@moss-api/users';

@Component({
  selector: 'moss-users-summary',
  imports: [TranslocoDirective, TxStatTile, TxStatTiles, TxNumberPipe],
  templateUrl: './users-summary.component.html',
  styleUrl: './users-summary.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersSummaryComponent {
  readonly summary = input.required<UsersSummary>();
}
