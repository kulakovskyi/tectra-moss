import { inject } from '@angular/core';
import { CanMatchFn, RedirectCommand, Router } from '@angular/router';
import { MossSessionService } from '@moss-pages/shared/auth';
import { MOSS_ERROR_ROUTE } from '@moss-pages/shared/errors';

export const sessionReachableGuard: CanMatchFn = (_route, segments) => {
  const path = `/${segments.map((segment) => segment.path).join('/')}`;
  if (!inject(MossSessionService).isUnreachable() || path.startsWith(MOSS_ERROR_ROUTE)) {
    return true;
  }
  const target = inject(Router).createUrlTree([MOSS_ERROR_ROUTE], { queryParams: { from: path } });
  return new RedirectCommand(target, { skipLocationChange: true });
};
