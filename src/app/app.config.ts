import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideTectra } from '@tectra-ng/core/config';
import { provideTxIcons, TX_ICONS } from '@tectra-ng/icons';
import { createTectraPreset, softStyle } from '@tectra-ng/themes';
import { provideMossI18n } from './core/i18n/provide-moss-i18n';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideTectra({
      preset: createTectraPreset({ style: softStyle, primary: 'emerald', surface: 'olive' }),
    }),
    provideTxIcons(TX_ICONS),
    ...provideMossI18n(),
  ],
};
