import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MAINTENANCE_GRID_HEIGHTS, MAINTENANCE_GRID_SIZE } from '../../data/maintenance.data';
import { MaintenanceTile } from '../../types/maintenance-tile.interface';

@Component({
  selector: 'moss-maintenance-grid',
  templateUrl: './maintenance-grid.component.html',
  styleUrl: './maintenance-grid.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class MaintenanceGridComponent {
  protected readonly columns = MAINTENANCE_GRID_SIZE.columns;
  protected readonly tiles: MaintenanceTile[] = Array.from(
    { length: MAINTENANCE_GRID_SIZE.rows * MAINTENANCE_GRID_SIZE.columns },
    (_, index) => {
      const row = Math.floor(index / MAINTENANCE_GRID_SIZE.columns);
      const column = index % MAINTENANCE_GRID_SIZE.columns;
      return {
        row,
        column,
        isFilled: MAINTENANCE_GRID_SIZE.rows - row <= MAINTENANCE_GRID_HEIGHTS[column],
      };
    },
  );
}
