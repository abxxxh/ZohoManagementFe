import { TestBed } from '@angular/core/testing';

import { Zohoservice } from './zohoservice';

describe('Zohoservice', () => {
  let service: Zohoservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Zohoservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
