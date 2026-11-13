import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { MOSS_SIGN_IN_ROUTE } from '@moss-pages/shared/auth';

export const signInRedirectGuard: CanActivateFn = (_route, state) =>
  inject(Router).createUrlTree([MOSS_SIGN_IN_ROUTE], { queryParams: { returnUrl: state.url } });
