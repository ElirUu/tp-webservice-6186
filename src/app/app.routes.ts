import { Routes } from '@angular/router';
import { MovieComponent } from './movies/movies.component';
import { CarComponent } from './cars/cars.component';
import { CurrencyComponent } from './currency/currency.component';
import { TtsComponent } from './tts/tts.component';
import { ExtraComponent } from './extra/extra.component';

export const routes: Routes = [
  { path: 'movies', component: MovieComponent },
  { path: 'cars', component: CarComponent },
  { path: 'currency', component: CurrencyComponent },
  { path: 'tts', component: TtsComponent },
  { path: 'extra', component: ExtraComponent },
  { path: '', redirectTo: '/movies', pathMatch: 'full' },
];