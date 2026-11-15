import { IntegrationApp } from './integration-app.enum';
import { IntegrationCategory } from './integration-category.enum';

export interface Integration {
  id: string;
  app: IntegrationApp;
  category: IntegrationCategory;
  connected: boolean;
  connectedAt: string | null;
  connectedBy: string | null;
}
