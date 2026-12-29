import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NAV_ITEMS } from '../nav-items';
import { SidebarComponent } from './sidebar.component';

describe('SidebarComponent', () => {
  it('renders one link per nav item', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(SidebarComponent);
    await fixture.whenStable();
    const links = (fixture.nativeElement as HTMLElement).querySelectorAll('a');
    expect(links.length).toBe(NAV_ITEMS.length);
    expect(fixture.nativeElement.textContent).toContain('Dashboard');
  });
});
