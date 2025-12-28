import { TestBed } from '@angular/core/testing';

import { BeansApi } from './beans-api';

describe('BeansApi', () => {
  let service: BeansApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BeansApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
