import { ApplicationConfig, mergeApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { MatDialogModule } from '@angular/material/dialog';
import { appConfig } from './app.config';

const clientConfig: ApplicationConfig = {
  providers: [
    provideClientHydration(),
    provideAnimations(),
    importProvidersFrom(MatDialogModule),
  ],
};

export const config = mergeApplicationConfig(appConfig, clientConfig);
