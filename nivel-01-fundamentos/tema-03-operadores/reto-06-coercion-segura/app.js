const valores = ['42', '', true, null, '   '];

for (const valor of valores) {
  const suma = valor + 5;
  const comparacion = valor == 0;
  const convertido = Number(valor);
  console.log({
    valor,
    tipo: typeof valor,
    suma,
    comparacion,
    convertido,
    finito: Number.isFinite(convertido)
  });
}
