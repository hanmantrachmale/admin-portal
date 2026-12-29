import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { DashboardPageComponent } from './features/dashboard/dashboard-page.component';
import { NotFoundComponent } from './features/not-found/not-found.component';
import { NAV_ITEMS } from './layout/nav-items';

describe('app routes (integration)', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter(routes)] }));

  it('declares feature routes as lazy', () => {
    const children = routes[0].children ?? [];
    const lazy = children.filter((r) => r.path);
    expect(lazy.length).toBeGreaterThan(0);
    expect(lazy.every((r) => !!r.loadChildren)).toBe(true);
  });

  it('lazy loads the dashboard inside the shell', async () => {
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl('/dashboard', DashboardPageComponent);
    expect(component).toBeInstanceOf(DashboardPageComponent);
    const el: HTMLElement = harness.routeNativeElement as HTMLElement;
    expect(el.textContent).toContain('Dashboard');
  });

  it('redirects the root to the dashboard', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/');
    expect(TestBed.inject(Router).url).toBe('/dashboard');
  });

  it('shows the not-found page for unknown urls', async () => {
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl('/nope', NotFoundComponent);
    expect(component).toBeInstanceOf(NotFoundComponent);
  });

  it('has a nav item for each top-level feature', () => {
    const paths = (routes[0].children ?? []).map((r) => '/' + r.path).filter((p) => p !== '/');
    expect(NAV_ITEMS.map((i) => i.route)).toEqual(expect.arrayContaining(paths));
  });
});
