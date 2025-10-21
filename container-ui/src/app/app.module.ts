import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

// Import app components
import { AppComponent } from './app.component';
import { MicroFrontendViewerComponent } from './micro-frontend-viewer/micro-frontend-viewer.component';

// Import routes
import { routes } from './app.routes';

@NgModule({
  declarations: [
    AppComponent,
    MicroFrontendViewerComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    CommonModule,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
