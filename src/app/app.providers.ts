import { Provider } from '@angular/core';
import { SomeService } from '../services/some.service';

export const appProviders: Provider[] = [
  SomeService,
];