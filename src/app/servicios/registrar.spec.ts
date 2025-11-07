import { TestBed } from '@angular/core/testing';

import { BicicletaRegistrar } from './registrar';

describe('BicicletaRegistrar', () => {
  let service: BicicletaRegistrar;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BicicletaRegistrar);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
