import { SomeComponent } from '../components/SomeComponent';

export const appConfig = {
  title: 'My App',
  version: '1.0.0',
  apiUrl: process.env.REACT_APP_API_URL,
  timeout: 5000,
  featureFlag: true,
  services: {
    someService: new SomeService(),
  },
};