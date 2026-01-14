import { Component } from '@angular/core';
import { Usuario } from '../usuario';
import { FormControl, FormsModule, Validators, NgForm } from '@angular/forms';
import { validadorDni } from '../validators/validadorDni';

@Component({
  selector: 'app-formulario-alta',
  imports: [FormsModule, validadorDni],
  templateUrl: './formulario-alta.html',
  styleUrl: './formulario-alta.css',
})
export class FormularioAlta {
  user = new Usuario();
  constructor() {}

  imprimir(formulario: NgForm) {
    console.log(this.user);
  }
}
