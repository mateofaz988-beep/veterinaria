import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms'; // ¡Importante para que funcione el 'this.email'!
import { AuthService } from '../../services/auth-service'; // Revisa que la ruta sea correcta

@Component({
  selector: 'app-login', // El nombre para usarlo en el HTML <app-login></app-login>
  standalone: true,
  imports: [FormsModule], // Necesario para usar [(ngModel)] en el HTML
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  // Variables para capturar lo que el usuario escribe
  email: string = '';
  password: string = '';

  // Inyectamos el servicio de autenticación
  private servicioAuth = inject(AuthService);

  // Función que se ejecuta al dar clic en el botón "Ingresar"
  iniciarSesion() {
    this.servicioAuth.login(this.email, this.password);
    alert('Bienvenidos al sistema');
  }
}