import { HttpErrorResponse } from '@angular/common/http';
import { ApiError } from '../types/api-error.interface';

export function isApiError(value: unknown): value is ApiError {
  return (
    typeof value === 'object' &&
    value !== null &&
    'status' in value &&
    'message' in value &&
    'fieldErrors' in value
  );
}

export function apiError(
  status: number,
  message = '',
  fieldErrors: Record<string, string> = {},
): ApiError {
  return { status, message, fieldErrors };
}

export function unauthorizedError(message = ''): ApiError {
  return apiError(401, message);
}

export function forbiddenError(): ApiError {
  return apiError(403);
}

export function notFoundError(): ApiError {
  return apiError(404);
}

export function validationError(fieldErrors: Record<string, string>, message = ''): ApiError {
  return apiError(422, message, fieldErrors);
}

export function toApiError(error: HttpErrorResponse): ApiError {
  const body: unknown = error.error;
  const record = typeof body === 'object' && body !== null ? (body as Record<string, unknown>) : {};
  const message =
    typeof record['message'] === 'string'
      ? record['message']
      : typeof record['error'] === 'string'
        ? record['error']
        : '';
  const fieldErrors =
    error.status === 422 && typeof record['fieldErrors'] === 'object' && record['fieldErrors']
      ? (record['fieldErrors'] as Record<string, string>)
      : {};
  return apiError(error.status, message, fieldErrors);
}
