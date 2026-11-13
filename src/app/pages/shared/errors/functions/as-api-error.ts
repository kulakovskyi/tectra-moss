import { ApiError, isApiError } from '@moss-api/shared/http';

export function asApiError(error: unknown): ApiError | null {
  if (isApiError(error)) {
    return error;
  }
  if (error instanceof Error && isApiError(error.cause)) {
    return error.cause;
  }
  return null;
}
