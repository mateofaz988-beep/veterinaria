import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { UsuarioServicio } from '../../services/usuario-servicio';

@Component({
  selector: 'app-formulario-cuenta',
  standalone: true,

  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulario-cuenta.html',
  styleUrl: './formulario-cuenta.css'
})
export class FormularioCuentaComponent {
  private fb = inject(FormBuilder);
  private usuarioService = inject(UsuarioServicio);

  reglaEmail = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';
  reglaPassword = '^(?=.*[A-Za-z])(?=.*\\d)[A-Za-z\\d]{8,}$';

  // Estructura del formulario con validaciones obligatorias
  formCuenta = this.fb.group({
    name: ['', [Validators.required]],
    phone: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.pattern(this.reglaEmail)]],
    password: ['', [Validators.required, Validators.pattern(this.reglaPassword)]],
    clave2: ['', [Validators.required]]
  }, { 
    
    validators: this.validarClaves 
  });

  /**
   * Procesa el envío del formulario a Firebase
   */
  registrar() {
    if (this.formCuenta.valid) {
      console.log('Enviando datos a MediVet Pro...', this.formCuenta.value);
      
      // 'as any' resuelve el conflicto de tipado con la interfaz Usuario
      this.usuarioService.postUsuario(this.formCuenta.value as any).subscribe({
        next: (respuesta) => {
          // Confirmación visual de éxito
          alert('¡Cuenta creada con éxito en MediVet Pro!');
          // Limpia los campos para un nuevo registro
          this.formCuenta.reset(); 
        },
        error: (error) => {
          console.error('Error de conexión:', error);
          alert('Error al conectar con la base de datos.');
        }
      });
    } else {
      alert('Por favor, revisa los errores en el formulario.');
    }
  }

  /**
   * Comprueba que la contraseña y su confirmación coincidan
   */
  validarClaves(control: AbstractControl): ValidationErrors | null {
    const clave1 = control.get('password')?.value;
    const clave2 = control.get('clave2')?.value;

    return clave1 === clave2 ? null : { noCoincide: true };
  }
}