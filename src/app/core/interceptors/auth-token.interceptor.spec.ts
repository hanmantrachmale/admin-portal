import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ENVIRONMENT } from '../config/environment.token';
import { TokenStorageService } from '../services/token-storage.service';
import { authTokenInterceptor } from './auth-token.interceptor';

describe('authTokenInterceptor', () => {
  let http: HttpClient;
  let controller: HttpTestingController;
  let token: string | null;

  beforeEach(() => {
    token = null;
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authTokenInterceptor])),
        provideHttpClientTesting(),
        { provide: TokenStorageService, useValue: { get: () => token } },
        {
          provide: ENVIRONMENT,
          useValue: { production: false, name: 'local', apiBaseUrl: 'http://api', logLevel: 'debug' },
        },
      ],
    });
    http = TestBed.inject(HttpClient);
    controller = TestBed.inject(HttpTestingController);
  });

  afterEach(() => controller.verify());

  it('adds the Authorization header to API requests when a token exists', () => {
    token = 'abc';
    http.get('http://api/users').subscribe();
    const req = controller.expectOne('http://api/users');
    expect(req.request.headers.get('Authorization')).toBe('Bearer abc');
    req.flush([]);
  });

  it('does not add the header without a token', () => {
    http.get('http://api/users').subscribe();
    const req = controller.expectOne('http://api/users');
    expect(req.request.headers.has('Authorization')).toBe(false);
    req.flush([]);
  });

  it('does not add the header to non-API URLs', () => {
    token = 'abc';
    http.get('http://other/x').subscribe();
    const req = controller.expectOne('http://other/x');
    expect(req.request.headers.has('Authorization')).toBe(false);
    req.flush({});
  });
});
