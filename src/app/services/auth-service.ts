import { Injectable } from '@angular/core';
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, User } from 'firebase/auth';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // Variable para guardar el estado del usuario
  usuario: User | null = null;
  
  private auth = getAuth();

  constructor() { }

  // --- LOGIN (Actualizado como en tu foto) ---
  login(email: string, password: string) {
    // Usamos signIn... y encadenamos el .then para guardar el usuario localmente
    return signInWithEmailAndPassword(this.auth, email, password)
      .then(respuesta => this.usuario = respuesta.user)
      .catch(err => console.error('No puede iniciar sesión', err.message));
  }

  // --- REGISTRO ---
  registrar(email: string, password: string) {
    return createUserWithEmailAndPassword(this.auth, email, password);
  }

  // --- LOGOUT (Actualizado como en tu foto) ---
  logout() {
    signOut(this.auth);
    this.usuario = null; // Limpiamos la variable local
  }
}