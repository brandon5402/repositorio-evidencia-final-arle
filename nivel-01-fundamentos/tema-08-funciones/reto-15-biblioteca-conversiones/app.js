function validarNumero(valor) {
  return Number.isFinite(valor);
}

function celsiusAFahrenheit(celsius, factor = 1.8) {
  if (!validarNumero(celsius) || !validarNumero(factor)) return 'Entrada inválida';
  return (celsius * factor) + 32;
}

function kmAMillas(km, factor = 0.621371) {
  if (!validarNumero(km) || !validarNumero(factor)) return 'Entrada inválida';
  return km * factor;
}

function pesosADolares(pesos, factor = 0.00024) {
  if (!validarNumero(pesos) || !validarNumero(factor)) return 'Entrada inválida';
  return pesos * factor;
}

function formatearResultado(valor, unidad) {
  return `${valor.toFixed(2)} ${unidad}`;
}

console.log(formatearResultado(celsiusAFahrenheit(25), '°F'));
console.log(formatearResultado(kmAMillas(10), 'mi'));
console.log(formatearResultado(pesosADolares(100000), 'USD'));
