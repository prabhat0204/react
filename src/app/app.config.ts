import { SomeService } from '../services/someService';

export const appConfig = {
  apiUrl: process.env.REACT_APP_API_URL,
  timeout: 5000,
  featureFlag: true,
  services: {
    someService: new SomeService(),
  },
};