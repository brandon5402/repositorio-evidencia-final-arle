function calcularEnvio(ciudad, peso, entregaUrgente, esMiembro) {
  let total = ciudad === 'Bogotá' ? 5000 : 8000;

  if (peso > 5) total += 3000;
  if (peso > 10) total += 2000;
  if (entregaUrgente) total += 4000;
  if (esMiembro && peso >= 3) total -= 1000;

  return { total, detalle: { ciudad, peso, entregaUrgente, esMiembro } };
}

console.log(calcularEnvio('Bogotá', 4, false, true));
console.log(calcularEnvio('Medellín', 12, true, false));
