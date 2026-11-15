import { IntegrationCategory } from '@moss-api/settings';
import { IntegrationConnection } from './integration-connection.enum';

export interface IntegrationsFilters {
  search: string;
  category: IntegrationCategory | null;
  connection: IntegrationConnection | null;
}
