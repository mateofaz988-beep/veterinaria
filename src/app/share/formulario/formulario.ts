import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
// 1. IMPORTACIÓN CRUCIAL: ReactiveFormsModule para que 'formGroup' funcione
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { UsuarioServicio } from '../../services/usuario-servicio';

@Component({
  selector: 'app-formulario',
  standalone: true,
  // 2. AGREGAR ReactiveFormsModule a los imports del componente standalone
  imports: [CommonModule, ReactiveFormsModule], 
  templateUrl: './formulario.html',
  styleUrl: './formulario.css'
})
export class Formulario {
  private fb = inject(FormBuilder);
  private usuarioService = inject(UsuarioServicio);

  // Reglas de validación para MediVet Pro
  reglaEmail = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';
  reglaPassword = '^(?=.*[A-Za-z])(?=.*\\d)[A-Za-z\\d]{8,}$';

  // 3. DEFINIR 'formCuenta' (Corrige los errores TS2339)
  formCuenta = this.fb.group({
    email: ['', [Validators.required, Validators.pattern(this.reglaEmail)]],
    password: ['', [Validators.required, Validators.pattern(this.reglaPassword)]],
    clave2: ['', [Validators.required]]
  }, { 
    validators: this.validarClaves // Validador para comparar contraseñas
  });

  // 4. DEFINIR el método 'registrar' (Corrige el error TS2339)
  registrar() {
    if (this.formCuenta.valid) {
      // Usamos el servicio de Firebase definido previamente
      this.usuarioService.postUsuario(this.formCuenta.value as any).subscribe({
        next: () => {
          alert('¡Registro en MediVet Pro exitoso!');
          this.formCuenta.reset();
        },
        error: (err: any) => console.error('Error al guardar:', err)
      });
    }
  }

  // Validador personalizado para manejar la propiedad 'noCoincide' del HTML
  validarClaves(control: AbstractControl): ValidationErrors | null {
    const clave1 = control.get('password')?.value;
    const clave2 = control.get('clave2')?.value;
    return clave1 === clave2 ? null : { noCoincide: true };
  }
}