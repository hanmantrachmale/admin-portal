import { environment as local } from './environment';
import { environment as dev } from './environment.dev';
import { environment as tst } from './environment.tst';
import { environment as prod } from './environment.prod';
import { Environment } from './environment.model';

describe('environments', () => {
  const cases: [string, Environment, Environment['name']][] = [
    ['default', local, 'local'],
    ['dev', dev, 'dev'],
    ['tst', tst, 'tst'],
    ['prod', prod, 'prod'],
  ];

  it.each(cases)('%s has the expected name and a valid shape', (_label, env, name) => {
    expect(env.name).toBe(name);
    expect(env.apiBaseUrl).toMatch(/^https?:\/\//);
    expect(env.logLevel).toBeTruthy();
  });

  it('marks only prod as production', () => {
    expect([local, dev, tst].every((e) => !e.production)).toBe(true);
    expect(prod.production).toBe(true);
  });
});
