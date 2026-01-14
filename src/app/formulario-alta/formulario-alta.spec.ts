import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormularioAlta } from './formulario-alta';

describe('FormularioAlta', () => {
  let component: FormularioAlta;
  let fixture: ComponentFixture<FormularioAlta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioAlta]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormularioAlta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
