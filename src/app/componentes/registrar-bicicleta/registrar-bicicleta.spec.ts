import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrarBicicleta } from './registrar-bicicleta';

describe('RegistrarBicicleta', () => {
  let component: RegistrarBicicleta;
  let fixture: ComponentFixture<RegistrarBicicleta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrarBicicleta]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistrarBicicleta);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
