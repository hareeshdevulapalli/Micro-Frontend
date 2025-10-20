import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';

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
    loadChildren: () => loadRemoteModule('mfe-01', './routes').then((m) => m.routes)
  },
  { 
    path: '**', 
    redirectTo: '/home' 
  }
];
