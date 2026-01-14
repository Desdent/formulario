export class Usuario {
  dni: string;
  nombre: string;
  apellidos: string;
  direccion: string;

  constructor(dni?: string, nombre?: string, apellidos?: string, direccion?: string) {
    this.dni = '';
    this.nombre = '';
    this.apellidos = '';
    this.direccion = '';
  }
}
