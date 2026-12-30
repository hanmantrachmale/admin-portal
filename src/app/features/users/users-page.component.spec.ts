import { TestBed } from '@angular/core/testing';
import { UsersPageComponent } from './users-page.component';

describe('UsersPageComponent', () => {
  it('renders the users header', () => {
    const fixture = TestBed.createComponent(UsersPageComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Users');
  });
});
