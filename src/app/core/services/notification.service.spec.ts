import { TestBed } from '@angular/core/testing';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NotificationService } from './notification.service';

describe('NotificationService', () => {
  const open = vi.fn();
  let service: NotificationService;

  beforeEach(() => {
    open.mockClear();
    TestBed.configureTestingModule({ providers: [{ provide: MatSnackBar, useValue: { open } }] });
    service = TestBed.inject(NotificationService);
  });

  it('shows errors in the snackbar', () => {
    service.error('bad');
    expect(open).toHaveBeenCalledWith('bad', 'Close', expect.objectContaining({ duration: 8000 }));
  });

  it('shows success messages in the snackbar', () => {
    service.success('ok');
    expect(open).toHaveBeenCalledWith('ok', 'Close', expect.objectContaining({ duration: 4000 }));
  });
});
