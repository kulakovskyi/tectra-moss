import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { MOSS_SIGN_IN_ROUTE, MossSessionService } from '@moss-pages/shared/auth';

export const twoFactorGuard: CanMatchFn = () => {
  const mossSessionService = inject(MossSessionService);
  const router = inject(Router);
  return (
    mossSessionService.pendingChallenge() !== null || router.createUrlTree([MOSS_SIGN_IN_ROUTE])
  );
};
