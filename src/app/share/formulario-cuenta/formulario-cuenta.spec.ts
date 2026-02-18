import { ComponentFixture, TestBed } from '@angular/core/testing';

// CORRECCIÓN: El nombre de la clase debe ser FormularioCuentaComponent
import { FormularioCuentaComponent } from './formulario-cuenta';

describe('FormularioCuentaComponent', () => {
  let component: FormularioCuentaComponent;
  let fixture: ComponentFixture<FormularioCuentaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // Al ser un componente Standalone, se incluye en imports
      imports: [FormularioCuentaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormularioCuentaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); // Ejecuta la detección de cambios inicial
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});