import { inject } from '@angular/core';
import { CanMatchFn } from '@angular/router';
import { MossSessionService } from '@moss-pages/shared/auth';

export const signedInGuard: CanMatchFn = () => inject(MossSessionService).isSignedIn();
