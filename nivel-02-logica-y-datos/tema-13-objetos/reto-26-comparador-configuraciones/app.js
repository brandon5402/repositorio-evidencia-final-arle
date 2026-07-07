'use strict';

const configuracionBase = {
  tema: 'claro',
  idioma: 'es',
  notificaciones: true,
  compactado: false
};

const preferenciasUsuario = {
  tema: 'oscuro',
  notificaciones: false,
  region: 'co'
};

const configuracionFinal = { ...configuracionBase, ...preferenciasUsuario };

console.log('Claves:', Object.keys(configuracionFinal));
console.log('Valores:', Object.values(configuracionFinal));
console.log('Entradas:', Object.entries(configuracionFinal));

const propiedadesDesconocidas = Object.keys(preferenciasUsuario).filter(
  (key) => !(key in configuracionBase)
);

console.log('Desconocidas:', propiedadesDesconocidas);

Object.freeze(configuracionFinal);
try {
  configuracionFinal.tema = 'alto-contraste';
} catch (error) {
  console.log('Cambio bloqueado:', error.message);
}
