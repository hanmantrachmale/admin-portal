export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface Environment {
  production: boolean;
  name: 'local' | 'dev' | 'tst' | 'prod';
  apiBaseUrl: string;
  logLevel: LogLevel;
}
