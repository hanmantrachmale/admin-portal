import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { ENVIRONMENT } from '../config/environment.token';
import { TokenStorageService } from '../services/token-storage.service';

/** Adds a bearer token to API requests when one is available (placeholder implementation). */
export const authTokenInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(TokenStorageService).get();
  const { apiBaseUrl } = inject(ENVIRONMENT);

  if (!token || !req.url.startsWith(apiBaseUrl)) {
    return next(req);
  }
  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
