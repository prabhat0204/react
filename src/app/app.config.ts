export interface AppConfig {
  apiUrl: string;
  appName: string;
  version: string;
}

export const appConfig: AppConfig = {
  apiUrl: 'https://api.example.com',
  appName: 'My Application',
  version: '1.0.0',
};