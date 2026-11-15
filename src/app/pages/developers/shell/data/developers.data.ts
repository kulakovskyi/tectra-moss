import { TectraConsoleLayoutTokens, TectraDeepPartial } from '@tectra-ng/themes';
import {
  ApiKeyExpiry,
  ApiKeyScope,
  ApiRequestMethod,
  ApiRequestStatusClass,
} from '@moss-api/api-keys';
import { TxTableColumn } from '@tectra-ng/ui/table';
import { TxTagSeverity } from '@tectra-ng/ui/tag';
import { ApiKeysColumn } from '../types/api-keys-column.enum';
import { DevelopersFilters } from '../types/developers-filters.interface';
import { DevelopersSection } from '../types/developers-section.enum';
import { DevelopersSectionItem } from '../types/developers-section-item.interface';
import { RequestStatusFilter } from '../types/request-status-filter.type';

export const DEVELOPERS_INITIAL_FILTERS: DevelopersFilters = {
  section: DevelopersSection.Keys,
  status: 'all',
};

export const DEVELOPERS_SECTIONS: readonly DevelopersSectionItem[] = [
  { section: DevelopersSection.Keys, icon: 'key' },
  { section: DevelopersSection.Requests, icon: 'server' },
  { section: DevelopersSection.Webhooks, icon: 'send' },
];

export const DEVELOPERS_API_BASE_URL = 'https://api.moss.example.com/v1';

export const API_KEY_SCOPES: readonly ApiKeyScope[] = Object.values(ApiKeyScope);

export const API_KEY_EXPIRIES: readonly ApiKeyExpiry[] = Object.values(ApiKeyExpiry);

export const API_KEY_NAME_MAX_LENGTH = 60;

export const API_KEYS_COLUMNS: readonly TxTableColumn[] = [
  { field: ApiKeysColumn.Name, cardTitle: true, minWidth: '12rem' },
  { field: ApiKeysColumn.Scopes, minWidth: '14rem' },
  { field: ApiKeysColumn.CreatedAt, minWidth: '9rem', hideInCard: true },
  { field: ApiKeysColumn.LastUsedAt, minWidth: '9rem' },
  { field: ApiKeysColumn.ExpiresAt, minWidth: '9rem' },
];

export const API_KEYS_SKELETON_ROWS = 5;

export const API_KEYS_SKELETON_COLUMNS = 5;

export const REQUEST_STATUS_FILTERS: readonly RequestStatusFilter[] = [
  'all',
  ...Object.values(ApiRequestStatusClass),
];

export const REQUEST_METHOD_SEVERITY: Record<ApiRequestMethod, TxTagSeverity> = {
  [ApiRequestMethod.Get]: 'secondary',
  [ApiRequestMethod.Post]: 'success',
  [ApiRequestMethod.Put]: 'warn',
  [ApiRequestMethod.Patch]: 'warn',
  [ApiRequestMethod.Delete]: 'danger',
};

export const REQUEST_ROW_SIZE = 48;

export const REQUEST_ROW_SIZE_MOBILE = 68;

export const REQUEST_LOG_HEIGHT = '34rem';

export const REQUEST_SKELETON_ROWS = 10;

export const SIGNING_SECRET_DEFAULT_LENGTH = 40;

export const SIGNING_SECRET_MIN_LENGTH = 24;

export const SIGNING_SECRET_MAX_LENGTH = 64;

export const DEVELOPERS_CONSOLE_TOKENS: TectraDeepPartial<TectraConsoleLayoutTokens> = {
  root: { minHeight: 'auto' },
};
