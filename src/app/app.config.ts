import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { ViewportScroller } from '@angular/common';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withNavigationErrorHandler,
} from '@angular/router';
import { provideAuthApi } from '@moss-api/auth';
import { provideContactsApi } from '@moss-api/contacts';
import { provideNotificationsApi } from '@moss-api/notifications';
import { provideMockBackend } from '@moss-api/shared/http';
import { provideMossAuth } from '@moss-pages/shared/auth';
import { redirectToErrorPage } from '@moss-pages/shared/errors';
import { MOSS_HEADER_OFFSET, MossConfig } from '@moss-pages/shared/config';
import { provideMossI18n, provideMossTitle } from '@moss-pages/shared/i18n';
import {
  MOSS_DEFAULT_RIPPLE,
  MOSS_PRESET,
  MOSS_STYLES,
  MOSS_THEME_STORAGE_KEY,
  MossThemeService,
} from '@moss-pages/shared/theme';
import { MOSS_CONFIG } from '@moss-pages/shared/tokens';
import { provideTectra } from '@tectra-ng/core/config';
import { provideTxIcons, TX_ICONS } from '@tectra-ng/icons';
import { provideTxScrolling } from '@tectra-ng/utils/scrolling';
import { routes } from './app.routes';
import { apiErrorInterceptor } from './interceptors/api-error.interceptor';
import { baseUrlInterceptor } from './interceptors/base-url.interceptor';
import { tokenInterceptor } from './interceptors/token.interceptor';

export function createAppConfig(config: MossConfig): ApplicationConfig {
  return {
    providers: [
      provideBrowserGlobalErrorListeners(),
      { provide: MOSS_CONFIG, useValue: config },
      provideRouter(
        routes,
        withComponentInputBinding(),
        withNavigationErrorHandler(redirectToErrorPage),
        withInMemoryScrolling({
          anchorScrolling: 'enabled',
          scrollPositionRestoration: 'disabled',
        }),
      ),
      provideHttpClient(
        withFetch(),
        withInterceptors([baseUrlInterceptor, tokenInterceptor, apiErrorInterceptor]),
      ),
      provideTectra({
        preset: MOSS_PRESET,
        ripple: MOSS_DEFAULT_RIPPLE,
        storageKey: MOSS_THEME_STORAGE_KEY,
        styles: MOSS_STYLES,
      }),
      provideTxIcons(TX_ICONS),
      provideMockBackend({
        latencyMs: config.api.mockLatencyMs,
        failureRate: config.api.mockFailureRate,
      }),
      provideAuthApi(config.api.mode),
      provideContactsApi(config.api.mode),
      provideNotificationsApi(config.api.mode),
      ...provideMossI18n(),
      provideMossAuth(),
      ...provideMossTitle(),
      provideAppInitializer(() => inject(MossThemeService).restoreSystemMode()),
      provideAppInitializer(() => inject(ViewportScroller).setOffset([0, MOSS_HEADER_OFFSET])),
      provideTxScrolling(),
    ],
  };
}
