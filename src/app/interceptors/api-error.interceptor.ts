import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { MOSS_SIGN_IN_ROUTE, MossSessionService } from '@moss-pages/shared/auth';
import { toApiError } from '@moss-api/shared/http';

export const apiErrorInterceptor: HttpInterceptorFn = (request, next) => {
  const mossSessionService = inject(MossSessionService);
  const router = inject(Router);
  return next(request).pipe(
    catchError((error: unknown) => {
      if (!(error instanceof HttpErrorResponse)) {
        return throwError(() => error);
      }
      const apiError = toApiError(error);
      if (
        apiError.status === 401 &&
        mossSessionService.isSignedIn() &&
        !request.url.includes('auth/')
      ) {
        mossSessionService.endSession();
        void router.navigate([MOSS_SIGN_IN_ROUTE], {
          queryParams: { returnUrl: router.url },
        });
      }
      return throwError(() => apiError);
    }),
  );
};
