import { MOSS_SIGNED_IN_HOME } from '@moss-pages/shared/auth';

export function safeReturnUrl(returnUrl: string | undefined): string {
  return returnUrl && returnUrl.startsWith('/') && !returnUrl.startsWith('//')
    ? returnUrl
    : MOSS_SIGNED_IN_HOME;
}
