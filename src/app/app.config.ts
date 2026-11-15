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
import { provideAccountApi } from '@moss-api/account';
import { provideSettingsApi } from '@moss-api/settings';
import { provideApiKeysApi } from '@moss-api/api-keys';
import { provideUsersApi } from '@moss-api/users';
import { provideAuditLogApi } from '@moss-api/audit-log';
import { provideCompaniesApi } from '@moss-api/companies';
import { provideDealsApi } from '@moss-api/deals';
import { provideProductsApi } from '@moss-api/products';
import { provideInvoicesApi } from '@moss-api/invoices';
import { provideTasksApi } from '@moss-api/tasks';
import { provideCalendarApi } from '@moss-api/calendar';
import { provideInboxApi } from '@moss-api/inbox';
import { provideHelpCenterApi } from '@moss-api/help-center';
import { provideOnboardingApi } from '@moss-api/onboarding';
import { provideDashboardApi } from '@moss-api/dashboard';
import { provideSalesReportApi } from '@moss-api/sales-report';
import { providePipelineReportApi } from '@moss-api/pipeline-report';
import { provideTeamReportApi } from '@moss-api/team-report';
import { provideFinanceReportApi } from '@moss-api/finance-report';
import { provideReportBuilderApi } from '@moss-api/report-builder';
import { provideProjectsApi } from '@moss-api/projects';
import { provideOrgChartApi } from '@moss-api/org-chart';
import { provideNotificationsApi } from '@moss-api/notifications';
import { provideMockBackend } from '@moss-api/shared/http';
import { provideMossAuth } from '@moss-pages/shared/auth';
import { redirectToErrorPage } from '@moss-pages/shared/errors';
import { MOSS_HEADER_OFFSET, MossConfig } from '@moss-pages/shared/config';
import { provideMossI18n, provideMossTitle } from '@moss-pages/shared/i18n';
import {
  MOSS_DEFAULT_RIPPLE,
  MOSS_PRESET,
  MOSS_PRESET_OVERRIDES,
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
        presetOverrides: MOSS_PRESET_OVERRIDES,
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
      provideAccountApi(config.api.mode),
      provideSettingsApi(config.api.mode),
      provideApiKeysApi(config.api.mode),
      provideUsersApi(config.api.mode),
      provideAuditLogApi(config.api.mode),
      provideCompaniesApi(config.api.mode),
      provideDealsApi(config.api.mode),
      provideProductsApi(config.api.mode),
      provideInvoicesApi(config.api.mode),
      provideTasksApi(config.api.mode),
      provideCalendarApi(config.api.mode),
      provideInboxApi(config.api.mode),
      provideHelpCenterApi(config.api.mode),
      provideOnboardingApi(config.api.mode),
      provideDashboardApi(config.api.mode),
      provideSalesReportApi(config.api.mode),
      providePipelineReportApi(config.api.mode),
      provideTeamReportApi(config.api.mode),
      provideFinanceReportApi(config.api.mode),
      provideReportBuilderApi(config.api.mode),
      provideProjectsApi(config.api.mode),
      provideOrgChartApi(config.api.mode),
      ...provideMossI18n(),
      provideMossAuth(),
      ...provideMossTitle(),
      provideAppInitializer(() => inject(MossThemeService).restoreSystemMode()),
      provideAppInitializer(() => inject(ViewportScroller).setOffset([0, MOSS_HEADER_OFFSET])),
      provideTxScrolling(),
    ],
  };
}
