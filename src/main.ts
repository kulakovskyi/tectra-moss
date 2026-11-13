import { bootstrapApplication } from '@angular/platform-browser';
import { loadMossConfig } from '@moss-pages/shared/config';
import { AppComponent } from './app/app.component';
import { createAppConfig } from './app/app.config';

loadMossConfig()
  .then((config) => bootstrapApplication(AppComponent, createAppConfig(config)))
  .catch((error: unknown) => console.error(error));
