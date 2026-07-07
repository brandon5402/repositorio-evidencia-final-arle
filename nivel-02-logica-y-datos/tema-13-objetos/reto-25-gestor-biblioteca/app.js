const libro = {
  id: 1,
  titulo: 'JavaScript esencial',
  autor: 'Ana Pérez',
  disponible: true,
  prestamos: 0,
  prestar() {
    if (!this.disponible) {
      console.log('El libro no está disponible para préstamo.');
      return;
    }

    this.disponible = false;
    this.prestamos += 1;
    console.log(`Prestado: ${this.titulo}`);
  },
  devolver() {
    this.disponible = true;
    console.log(`Devuelto: ${this.titulo}`);
  },
  obtenerResumen() {
    return `${this.titulo} - ${this.disponible ? 'disponible' : 'prestado'} - préstamos: ${this.prestamos}`;
  }
};

libro['codigoInterno'] = 'B-001';
libro.prestar();
libro.prestar();
libro.devolver();
console.log(libro.obtenerResumen());
