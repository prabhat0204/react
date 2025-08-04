import { SomeComponent } from './components/SomeComponent';

export interface AppConfig {
  apiUrl: string;
  timeout: number;
  retryAttempts: number;
}

export const appConfig: AppConfig = {
  apiUrl: 'https://api.example.com',
  timeout: 5000,
  retryAttempts: 3
};