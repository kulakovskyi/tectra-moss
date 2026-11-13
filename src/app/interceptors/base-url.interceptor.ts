import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { MOSS_CONFIG } from '@moss-pages/shared/tokens';

export const baseUrlInterceptor: HttpInterceptorFn = (request, next) => {
  const config = inject(MOSS_CONFIG);
  if (/^(https?:)?\/\//.test(request.url) || request.url.startsWith('/')) {
    return next(request);
  }
  const baseUrl = config.api.baseUrl.replace(/\/$/, '');
  return next(request.clone({ url: `${baseUrl}/${request.url}` }));
};
