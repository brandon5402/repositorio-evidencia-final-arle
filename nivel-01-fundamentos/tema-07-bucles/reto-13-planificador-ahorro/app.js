let ahorroInicial = 100000;
let aporteMensual = 200000;
let rendimientoMensual = 0.01;
let meta = 2000000;
let saldo = ahorroInicial;
let totalAportado = ahorroInicial;
let rendimientoTotal = 0;

const meses = [];

for (let mes = 1; mes <= 12; mes += 1) {
  saldo += aporteMensual;
  totalAportado += aporteMensual;
  const rendimiento = saldo * rendimientoMensual;
  saldo += rendimiento;
  rendimientoTotal += rendimiento;

  meses.push({ mes, aporte: aporteMensual, rendimiento, saldo });
}

const mesMeta = meses.find((item) => item.saldo >= meta);
console.log({ totalAportado, rendimientoTotal, saldo, mesMeta });
