import { MaintenanceFact } from '../types/maintenance-fact.interface';
import { MaintenanceGridSize } from '../types/maintenance-grid-size.interface';

export const MAINTENANCE_GRID_SIZE: MaintenanceGridSize = { rows: 7, columns: 12 };

export const MAINTENANCE_GRID_HEIGHTS: number[] = [3, 5, 4, 6, 5, 7, 6, 4, 5, 6, 7, 5];

export const MAINTENANCE_FACTS: MaintenanceFact[] = [
  { key: 'data', icon: 'check', isDone: true },
  { key: 'progress', icon: 'wrench', isDone: false },
  { key: 'locked', icon: 'lock', isDone: false },
];
