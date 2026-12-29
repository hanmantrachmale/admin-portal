import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { getErrorMessage } from '../../shared/utils/error-message';
import { NotificationService } from '../services/notification.service';

/** Notifies the user about failed HTTP calls and rethrows so callers can still react. */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const notifications = inject(NotificationService);

  return next(req).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse) {
        notifications.error(getErrorMessage(error));
      }
      return throwError(() => error);
    }),
  );
};
