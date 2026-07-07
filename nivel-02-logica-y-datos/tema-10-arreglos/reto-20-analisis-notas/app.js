const notas = [4.5, 3.8, 5, 4.2, 2.9];

function promedio(numeros) {
  const total = numeros.reduce((acc, valor) => acc + valor, 0);
  return total / numeros.length;
}

function aprobadas(numeros) {
  return numeros.filter((valor) => valor >= 3.5);
}

console.log({ promedio: promedio(notas), aprobadas: aprobadas(notas).length });
