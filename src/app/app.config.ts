import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { provideAuthApi } from '@moss-api/auth';
import { provideMockBackend } from '@moss-api/shared/http';
import { provideMossAuth } from '@moss-pages/shared/auth';
import { MOSS_HEADER_OFFSET, MossConfig } from '@moss-pages/shared/config';
import { provideMossI18n, provideMossTitle } from '@moss-pages/shared/i18n';
import { MOSS_PRESET, MossThemeService } from '@moss-pages/shared/theme';
import { MOSS_CONFIG } from '@moss-pages/shared/tokens';
import { provideTectra } from '@tectra-ng/core/config';
import { provideTxIcons, TX_ICONS } from '@tectra-ng/icons';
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
        withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
      ),
      provideHttpClient(
        withFetch(),
        withInterceptors([baseUrlInterceptor, tokenInterceptor, apiErrorInterceptor]),
      ),
      provideTectra({ preset: MOSS_PRESET }),
      provideTxIcons(TX_ICONS),
      provideMockBackend({ latencyMs: config.api.mockLatencyMs }),
      provideAuthApi(config.api.mode),
      ...provideMossI18n(),
      provideMossAuth(),
      ...provideMossTitle(),
      provideAppInitializer(() => inject(MossThemeService).restoreMode()),
      provideAppInitializer(() => inject(ViewportScroller).setOffset([0, MOSS_HEADER_OFFSET])),
    ],
  };
}
