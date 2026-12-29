import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ShellComponent } from './shell.component';

describe('ShellComponent', () => {
  it('toggles the sidebar', () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const shell = TestBed.createComponent(ShellComponent).componentInstance;
    expect(shell.opened()).toBe(true);
    shell.toggle();
    expect(shell.opened()).toBe(false);
  });
});
