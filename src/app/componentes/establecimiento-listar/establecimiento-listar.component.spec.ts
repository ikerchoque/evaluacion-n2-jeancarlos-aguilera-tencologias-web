import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EstablecimientoListarComponent } from './establecimiento-listar.component';

describe('EstablecimientoListarComponent', () => {
  let component: EstablecimientoListarComponent;
  let fixture: ComponentFixture<EstablecimientoListarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EstablecimientoListarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EstablecimientoListarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
