import { HttpErrorResponse } from '@angular/common/http';
import { ErrorHandler, Injectable, inject } from '@angular/core';
import { getErrorMessage } from '../../shared/utils/error-message';
import { NotificationService } from '../services/notification.service';

/** Application-level error handler: logs every error and informs the user. */
@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  private readonly notifications = inject(NotificationService);

  handleError(error: unknown): void {
    console.error('Unhandled application error', error);

    // HTTP errors are already reported to the user by the error interceptor.
    if (error instanceof HttpErrorResponse) {
      return;
    }
    this.notifications.error(getErrorMessage(error));
  }
}
