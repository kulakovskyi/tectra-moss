import { EnvironmentProviders, inject, provideAppInitializer } from '@angular/core';
import { MossSessionService } from '../services/moss-session.service';

export function provideMossAuth(): EnvironmentProviders {
  return provideAppInitializer(() => inject(MossSessionService).restoreSession());
}
