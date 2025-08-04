import { Route } from '@angular/router';
import { ResponseDisplay } from '../components/ResponseDisplay';
import { FetchButton } from '../components/FetchButton';
export const appRoutes = [
  { path: 'response', component: ResponseDisplay },
  { path: 'fetch', component: FetchButton }
];