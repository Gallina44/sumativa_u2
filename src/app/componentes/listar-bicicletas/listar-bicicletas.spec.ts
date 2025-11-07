import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListarBicicletasService } from '../../servicios/listar';

describe('ListarBicicletasService', () => {
  let service: ListarBicicletasService;
  let fixture: ComponentFixture<ListarBicicletasService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListarBicicletasService],
      providers: [ListarBicicletasService] 
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListarBicicletasService);
    service = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(service).toBeTruthy();
  });
});
