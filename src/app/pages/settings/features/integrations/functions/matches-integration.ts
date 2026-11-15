import { Integration } from '@moss-api/settings';
import { TX_BRAND_TITLES } from '@tectra-ng/brand-icons';
import { IntegrationConnection } from '../types/integration-connection.enum';
import { IntegrationsFilters } from '../types/integrations-filters.interface';

export function matchesIntegration(
  integration: Integration,
  filters: IntegrationsFilters,
  description: string,
): boolean {
  const search = filters.search.trim().toLowerCase();
  const text = `${TX_BRAND_TITLES[integration.app]} ${description}`.toLowerCase();
  const connection = integration.connected
    ? IntegrationConnection.Connected
    : IntegrationConnection.Available;
  return (
    (!search || text.includes(search)) &&
    (!filters.category || filters.category === integration.category) &&
    (!filters.connection || filters.connection === connection)
  );
}
