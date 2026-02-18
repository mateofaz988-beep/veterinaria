
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBarComponent } from './share/nav-bar/nav-bar';
import { FooterComponent } from './share/footer/footer';



@Component({
  selector: 'app-root',
  standalone: true,
  // CORRECCIÓN 2: Agregarlo aquí con el nombre exacto
  imports: [RouterOutlet, NavBarComponent, FooterComponent], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'veterinaria-app';
}