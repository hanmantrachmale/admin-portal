import { HttpClient, HttpErrorResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { NotificationService } from '../services/notification.service';
import { errorInterceptor } from './error.interceptor';

describe('errorInterceptor', () => {
  const error = vi.fn();
  let http: HttpClient;
  let controller: HttpTestingController;

  beforeEach(() => {
    error.mockClear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([errorInterceptor])),
        provideHttpClientTesting(),
        { provide: NotificationService, useValue: { error } },
      ],
    });
    http = TestBed.inject(HttpClient);
    controller = TestBed.inject(HttpTestingController);
  });

  afterEach(() => controller.verify());

  it.each([
    [401, /session has expired/],
    [404, /not found/],
    [500, /server error/],
  ])('notifies and rethrows for HTTP %s', (status, pattern) => {
    let caught: unknown;
    http.get('/x').subscribe({ error: (e) => (caught = e) });
    controller.expectOne('/x').flush('fail', { status, statusText: 'err' });

    expect(error).toHaveBeenCalledWith(expect.stringMatching(pattern));
    expect(caught).toBeInstanceOf(HttpErrorResponse);
  });

  it('notifies about network errors (status 0)', () => {
    let caught: unknown;
    http.get('/x').subscribe({ error: (e) => (caught = e) });
    controller.expectOne('/x').error(new ProgressEvent('error'));

    expect(error).toHaveBeenCalledWith(expect.stringMatching(/reach the server/));
    expect(caught).toBeInstanceOf(HttpErrorResponse);
  });

  it('does not notify on success', () => {
    http.get('/x').subscribe();
    controller.expectOne('/x').flush({});
    expect(error).not.toHaveBeenCalled();
  });
});
