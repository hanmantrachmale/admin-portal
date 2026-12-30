import { TestBed } from '@angular/core/testing';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  it('renders the title and emits menuToggle on click', () => {
    const fixture = TestBed.createComponent(HeaderComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).toContain('Admin Portal');
    let count = 0;
    fixture.componentInstance.menuToggle.subscribe(() => count++);
    el.querySelector('button')?.click();
    expect(count).toBe(1);
  });
});
