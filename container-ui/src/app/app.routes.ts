import { Routes } from '@angular/router';
import { MicroFrontendViewerComponent } from './micro-frontend-viewer/micro-frontend-viewer.component';

export const routes: Routes = [
  { 
    path: '', 
    redirectTo: '/home', 
    pathMatch: 'full' 
  },
  { 
    path: 'home', 
    loadChildren: () => import('./home/home.module').then(m => m.HomeModule)
  },
  { 
    path: 'mfe01', 
    component: MicroFrontendViewerComponent
  },
  { 
    path: '**', 
    redirectTo: '/home' 
  }
];
