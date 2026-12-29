import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatToolbar } from '@angular/material/toolbar';

@Component({
  selector: 'app-header',
  imports: [MatToolbar, MatIconButton, MatIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <mat-toolbar color="primary">
      <button mat-icon-button type="button" aria-label="Toggle navigation" (click)="menuToggle.emit()">
        <mat-icon>menu</mat-icon>
      </button>
      <span>Admin Portal</span>
    </mat-toolbar>
  `,
})
export class HeaderComponent {
  readonly menuToggle = output<void>();
}
