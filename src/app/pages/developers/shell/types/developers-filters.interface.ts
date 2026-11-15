import { DevelopersSection } from './developers-section.enum';
import { RequestStatusFilter } from './request-status-filter.type';

export interface DevelopersFilters {
  section: DevelopersSection;
  status: RequestStatusFilter;
}
