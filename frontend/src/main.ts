/**
 * Purpose: Entry point that boots the standalone Angular application using appConfig.
 * Impact if changed: Changing the root component or config breaks initial startup for the entire app.
 */
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
