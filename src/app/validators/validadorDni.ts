import { Directive, Input } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

// Esta anotacion es lo que le dice a angular que es una instruccion que debe buscar
// Las directivas son nuevos atributos html
@Directive({
  selector: '[validadorDni]', // Este será el atributo que uses en el HTML
  standalone: true,
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: validadorDni,
      multi: true,
    },
  ],
})
export class validadorDni implements Validator {
  // La función validate es la que Angular llamará automáticamente
  validate(control: AbstractControl): ValidationErrors | null {
    const valor = control.value;

    // Tu lógica de validación personalizada
    const esValido = /^[0-9]{8}[TRWAGMYFPDXBNJZSQVHLCKE]$/i.test(valor);

    return esValido ? null : { dniInvalido: true };
  }
}
