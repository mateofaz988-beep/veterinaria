import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

export interface Usuario {
  id?: string; // Los IDs de Firebase son strings (ej: "-Nkd8...")
  name: string;
  email: string;
  phone: string;
  username?: string;
  website?: string;
}

@Injectable({
  providedIn: 'root'
})
export class UsuarioServicio {
  private http = inject(HttpClient);
  
  // URL base de tu base de datos en Firebase para la veterinaria
  private API_URL = 'https://apple-a87c3-default-rtdb.firebaseio.com/usuarios';

  // --- MÉTODO GET (LEER TODOS LOS REGISTROS) ---
  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<{ [key: string]: Usuario }>(`${this.API_URL}.json`)
      .pipe(
        map(respuesta => {
          // Si no hay datos, retornamos un arreglo vacío
          if (!respuesta) {
            return [];
          }
          // Convertimos el objeto de Firebase en un arreglo manejable por Angular
          return Object.keys(respuesta).map(key => ({
            ...respuesta[key],
            id: key 
          }));
        })
      );
  }

  // --- MÉTODO GET POR ID (BUSCAR UN PACIENTE/USUARIO ESPECÍFICO) ---
  getUsuarioById(id: string): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.API_URL}/${id}.json`);
  }

  // --- MÉTODO POST (CREAR NUEVA CUENTA O REGISTRO) ---
  postUsuario(usuario: Usuario): Observable<any> {
    // Firebase requiere .json al final de la URL
    return this.http.post(`${this.API_URL}.json`, usuario);
  }

  // --- MÉTODO PUT (ACTUALIZAR DATOS EXISTENTES) ---
  putUsuario(id: string, usuario: Usuario): Observable<any> {
    return this.http.put(`${this.API_URL}/${id}.json`, usuario);
  }

  // --- MÉTODO DELETE (ELIMINAR REGISTRO) ---
  deleteUsuario(id: string): Observable<any> {
    return this.http.delete(`${this.API_URL}/${id}.json`);
  }
}