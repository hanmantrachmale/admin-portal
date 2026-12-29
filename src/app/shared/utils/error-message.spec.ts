import { HttpErrorResponse } from '@angular/common/http';
import { getErrorMessage } from './error-message';

describe('getErrorMessage', () => {
  it.each([
    [0, /reach the server/],
    [401, /session has expired/],
    [403, /permission/],
    [404, /not found/],
    [500, /server error/],
  ])('maps HTTP %s', (status, pattern) => {
    expect(getErrorMessage(new HttpErrorResponse({ status }))).toMatch(pattern);
  });

  it('uses Error messages and strings', () => {
    expect(getErrorMessage(new Error('boom'))).toBe('boom');
    expect(getErrorMessage('oops')).toBe('oops');
  });

  it('falls back for unknown values', () => {
    expect(getErrorMessage(undefined)).toBe('An unexpected error occurred.');
  });
});
