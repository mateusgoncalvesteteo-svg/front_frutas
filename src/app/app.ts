import { Component, signal } from '@angular/core';
import { ListaFrutas } from './frutas/lista-frutas/lista-frutas';

@Component({
  imports: [ListaFrutas],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frutas-front');
}