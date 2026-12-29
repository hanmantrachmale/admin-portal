import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { NotificationService } from '../services/notification.service';
import { GlobalErrorHandler } from './global-error-handler';

describe('GlobalErrorHandler', () => {
  const error = vi.fn();
  let handler: GlobalErrorHandler;

  beforeEach(() => {
    error.mockClear();
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    TestBed.configureTestingModule({
      providers: [GlobalErrorHandler, { provide: NotificationService, useValue: { error } }],
    });
    handler = TestBed.inject(GlobalErrorHandler);
  });

  afterEach(() => vi.restoreAllMocks());

  it('logs and notifies for unexpected errors', () => {
    handler.handleError(new Error('boom'));
    expect(console.error).toHaveBeenCalled();
    expect(error).toHaveBeenCalledWith('boom');
  });

  it('logs but does not notify again for HTTP errors', () => {
    handler.handleError(new HttpErrorResponse({ status: 500 }));
    expect(console.error).toHaveBeenCalled();
    expect(error).not.toHaveBeenCalled();
  });
});
