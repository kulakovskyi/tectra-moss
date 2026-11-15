import { ApiRequestMethod } from './api-request-method.enum';
import { ApiRequestStatusClass } from './api-request-status-class.enum';

export interface ApiRequest {
  id: string;
  at: string;
  method: ApiRequestMethod;
  path: string;
  status: number;
  latencyMs: number;
  keyPrefix: string;
}

export interface ApiRequestsQuery {
  status: ApiRequestStatusClass | null;
}
