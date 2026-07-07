const participantes = ['Ana', 'Luis', 'Marta', 'Carlos'];
const puntajes = [85, 92, 71, 98];

function elegirGanador(lista) {
  const indice = Math.floor(Math.random() * lista.length);
  return lista[indice];
}

function generarAleatorios(cantidad, min, max) {
  return Array.from({ length: cantidad }, () => Math.floor(Math.random() * (max - min + 1)) + min);
}

const numeros = generarAleatorios(10, 1, 50);
const promedio = numeros.reduce((acc, valor) => acc + valor, 0) / numeros.length;
const minimo = Math.min(...numeros);
const maximo = Math.max(...numeros);

const formatoNumero = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 2 });
const formatoMoneda = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' });

console.log('Ganador:', elegirGanador(participantes));
console.log('Números:', numeros);
console.log('Mínimo:', minimo, 'Máximo:', maximo, 'Promedio:', formatoNumero.format(promedio));
console.log('Rango:', formatoNumero.format(maximo - minimo));
console.log('Moneda:', formatoMoneda.format(1250000));
