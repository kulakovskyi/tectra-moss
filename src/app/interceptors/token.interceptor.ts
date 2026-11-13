import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { MOSS_CONFIG } from '@moss-pages/shared/tokens';
import { SessionTokenService } from '@moss-api/shared/session';

export const tokenInterceptor: HttpInterceptorFn = (request, next) => {
  const token = inject(SessionTokenService).value();
  const baseUrl = inject(MOSS_CONFIG).api.baseUrl;
  if (!token || !request.url.startsWith(baseUrl)) {
    return next(request);
  }
  return next(request.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
