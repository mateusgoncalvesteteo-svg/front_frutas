import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormularioFruta } from './formulario-fruta';

describe('FormularioFruta', () => {
  let component: FormularioFruta;
  let fixture: ComponentFixture<FormularioFruta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioFruta],
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioFruta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
