import { ComponentFixture, TestBed } from '@angular/core/testing';

// 👇 1. CAMBIO: Importamos el nombre correcto de la clase
import { RegistrosComponent } from './registros'; 

describe('RegistrosComponent', () => { // 👈 2. Actualizamos el nombre aquí
  let component: RegistrosComponent;   // 👈 3. Aquí
  let fixture: ComponentFixture<RegistrosComponent>; // 👈 4. Y aquí

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrosComponent] // 👈 5. Y en los imports
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistrosComponent); // 👈 6. Finalmente aquí
    component = fixture.componentInstance;
    fixture.detectChanges(); // Es mejor usar detectChanges() que whenStable() al inicio
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});