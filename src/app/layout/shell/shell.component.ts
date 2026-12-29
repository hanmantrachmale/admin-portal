import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../header/header.component';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-shell',
  imports: [
    MatSidenavContainer,
    MatSidenav,
    MatSidenavContent,
    RouterOutlet,
    HeaderComponent,
    SidebarComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-header (menuToggle)="toggle()" />
    <mat-sidenav-container class="container">
      <mat-sidenav mode="side" [opened]="opened()" (closedStart)="opened.set(false)">
        <app-sidebar />
      </mat-sidenav>
      <mat-sidenav-content class="content">
        <router-outlet />
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
    }
    .container {
      flex: 1;
    }
    mat-sidenav {
      width: 240px;
    }
    .content {
      padding: 24px;
    }
  `,
})
export class ShellComponent {
  readonly opened = signal(true);

  toggle(): void {
    this.opened.update((v) => !v);
  }
}
