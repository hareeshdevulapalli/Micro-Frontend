import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
  { 
    path: 'mfe01', 
    loadChildren: () => loadRemoteModule('mfe-01', './routes').then((m) => m.routes)
  }
];
