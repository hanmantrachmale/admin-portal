import { TestBed } from '@angular/core/testing';
import { PageHeaderComponent } from './page-header.component';

describe('PageHeaderComponent', () => {
  it('renders title and optional subtitle', () => {
    const fixture = TestBed.createComponent(PageHeaderComponent);
    fixture.componentRef.setInput('title', 'Users');
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('h1')?.textContent).toBe('Users');
    expect(el.querySelector('p')).toBeNull();
    fixture.componentRef.setInput('subtitle', 'Manage');
    fixture.detectChanges();
    expect(el.querySelector('p')?.textContent).toBe('Manage');
  });
});
