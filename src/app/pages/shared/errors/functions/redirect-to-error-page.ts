import { inject } from '@angular/core';
import { NavigationError, RedirectCommand, Router } from '@angular/router';
import { MOSS_ERROR_ROUTE } from '../data/error-routes.data';

export function redirectToErrorPage(error: NavigationError): RedirectCommand | false {
  if (error.url.startsWith(MOSS_ERROR_ROUTE)) {
    return false;
  }
  const router = inject(Router);
  const target = router.createUrlTree([MOSS_ERROR_ROUTE], { queryParams: { from: error.url } });
  return new RedirectCommand(target, { skipLocationChange: true });
}
