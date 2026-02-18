import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home';
import { ConsultaComponent } from './features/consulta/consulta';
import { AcercaComponent } from './features/acerca/acerca';
import { MascotasComponent } from './models/mascotas/mascotas';
import { RegistrosComponent } from './features/registros/registros';

// 1. IMPORTACIÓN CORREGIDA
// Asegúrate de que el nombre coincida exactamente con la clase en formulario-cuenta.ts
import { FormularioCuentaComponent } from './share/formulario-cuenta/formulario-cuenta';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: HomeComponent },
    { path: 'consulta', component: ConsultaComponent },
    { path: 'mascotas', component: MascotasComponent },
    { path: 'acerca', component: AcercaComponent },
    { path: 'registros', component: RegistrosComponent },

    // 2. RUTA ACTUALIZADA CON EL NOMBRE CORRECTO
    { path: 'cuenta', component: FormularioCuentaComponent },

    // Comodín para redirección
    { path: '**', redirectTo: 'home' }
];