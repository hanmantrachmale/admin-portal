import { TestBed } from '@angular/core/testing';
import { TokenStorageService } from './token-storage.service';

describe('TokenStorageService', () => {
  beforeEach(() => sessionStorage.clear());

  it('sets, gets and clears the token', () => {
    const service = TestBed.inject(TokenStorageService);
    expect(service.get()).toBeNull();
    service.set('abc');
    expect(service.get()).toBe('abc');
    service.clear();
    expect(service.get()).toBeNull();
  });
});
