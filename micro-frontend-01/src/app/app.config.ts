import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideClientHydration } from '@angular/platform-browser';

import { routes } from './app.routes';
import { AuthenticationService } from './core/services/authentication.service';
import { AppConfigService } from './core/services/app-config.service';
import { DataService } from './core/services/data-service.service';
import { LoadingService } from './core/services/loading.service';
import { RepositoryService } from './core/services/repository.service';
import { UtilityService } from './core/services/utility.service';
import { DocContributeService } from './core/services/doc-contribute.service';
import { CustomFilterService } from './core/services/custom-filter.service';
import { CheckBoxSelectionService } from '@syncfusion/ej2-angular-dropdowns';
import { ToolbarService, LinkService } from '@syncfusion/ej2-angular-richtexteditor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }), 
    provideRouter(routes),
    provideHttpClient(),
    provideAnimations(),
    provideClientHydration(),
    AuthenticationService,
    AppConfigService,
    DataService,
    LoadingService,
    RepositoryService,
    UtilityService,
    DocContributeService,
    CustomFilterService,
    CheckBoxSelectionService,
    ToolbarService,
    LinkService
  ]
};
