import { TestBed } from '@angular/core/testing';

import { ListarBicicletas } from './listaer';

describe('ListarBicicletas', () => {
  let service: ListarBicicletas;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ListarBicicletas);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
