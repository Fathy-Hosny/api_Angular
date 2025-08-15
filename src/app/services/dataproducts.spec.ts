import { TestBed } from '@angular/core/testing';

import { Dataproducts } from './dataproducts';

describe('Dataproducts', () => {
  let service: Dataproducts;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Dataproducts);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
