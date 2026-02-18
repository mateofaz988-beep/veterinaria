import { Component, Input } from '@angular/core'; // 1. Importar Input
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class HeroComponent {
  // 2. Definir las variables que faltaban en el HTML
  // Usamos @Input() para permitir que otros componentes envíen estos datos
  
  @Input() imagen: string = 'https://link-por-defecto.com/imagen.jpg'; 
  @Input() subtitulo: string = '';
  @Input() titulo: string = '';
  @Input() descripcion: string = '';
  @Input() button: string = '';
  
  // Esta soluciona el error: Can't bind to 'mostrarBoton'
  @Input() mostrarBoton: boolean = true; 
}