import { Environment } from './environment.model';

/** Default (local development) environment. Replaced per build configuration. */
export const environment: Environment = {
  production: false,
  name: 'local',
  apiBaseUrl: 'http://localhost:8080/api',
  logLevel: 'debug',
};
