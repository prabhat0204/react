import { SomeComponent } from './components/SomeComponent';

export interface AppConfig {
  apiUrl: string;
}

export const appConfig: AppConfig = {
  apiUrl: 'https://api.example.com'
};