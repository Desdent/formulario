import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormularioAlta } from './formulario-alta/formulario-alta';

@Component({
  selector: 'app-root',
  imports: [FormularioAlta],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('formulario');
}
