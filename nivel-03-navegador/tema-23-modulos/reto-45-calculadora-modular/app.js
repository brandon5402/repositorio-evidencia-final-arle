import { sumar, restar, multiplicar, dividir } from './operaciones.js';
import { validarNumeros } from './validaciones.js';
import formatearResultado from './formato.js';

function ejecutarOperacion(operacion, a, b) {
  validarNumeros(a, b);
  const resultado = operacion(a, b);
  return formatearResultado(resultado);
}

console.log('Suma:', ejecutarOperacion(sumar, 10, 5));
console.log('Resta:', ejecutarOperacion(restar, 10, 5));
console.log('Multiplicación:', ejecutarOperacion(multiplicar, 10, 5));
try {
  console.log('División:', ejecutarOperacion(dividir, 10, 0));
} catch (error) {
  console.error(error.message);
}
