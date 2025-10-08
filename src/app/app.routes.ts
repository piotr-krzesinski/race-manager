import { Routes } from '@angular/router';
import { LandingComponent } from './pages/landing-page/landing-page';
import { RaceDetailsComponent } from './pages/race-details/race-details';
import { JockeysComponent } from './pages/jockeys/jockeys';
import { JockeyDetailsComponent } from './pages/jockey-details/jockey-details';

export const routes: Routes = [
  { path: '', component: LandingComponent, title: 'Dashboard' },
  { path: 'jockeys', component: JockeysComponent, title: 'Jockeys' },
  { path: 'jockeys/:id', component: JockeyDetailsComponent, title: 'Jockey Details' },
  { path: 'races/:id', component: RaceDetailsComponent, title: 'Race Details' },
  { path: '**', redirectTo: '' },
];
