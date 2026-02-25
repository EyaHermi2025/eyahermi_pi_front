import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'backoffice', loadChildren: () => import('./backoffice/backoffice.module').then(m => m.BackofficeModule) },
  { path: 'frontoffice', loadChildren: () => import('./frontoffice/frontoffice.module').then(m => m.FrontofficeModule) },
  { path: 'admin-clubs', loadChildren: () => import('./clubs/clubs.module').then(m => m.ClubsModule) },
  { path: 'admin-events', loadChildren: () => import('./events/events.module').then(m => m.EventsModule) },
  { path: 'admin-spaces', loadChildren: () => import('./spaces/spaces.module').then(m => m.SpacesModule) },
  { path: '', redirectTo: '/frontoffice', pathMatch: 'full' }
];
