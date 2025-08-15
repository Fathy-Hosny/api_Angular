import { TestBed } from '@angular/core/testing';

import { Datamovies } from './datamovies';

describe('Datamovies', () => {
  let service: Datamovies;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Datamovies);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
