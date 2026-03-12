import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GaleriaComponent } from './galeria/galeria';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GaleriaComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('filtro_imagenes');
}
