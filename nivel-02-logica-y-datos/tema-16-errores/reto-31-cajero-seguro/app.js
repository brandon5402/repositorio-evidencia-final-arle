function retirar(saldo, monto) {
  if (typeof saldo !== 'number' || typeof monto !== 'number') {
    throw new Error('El saldo y el monto deben ser números.');
  }

  if (monto <= 0) {
    throw new Error('El monto debe ser mayor que cero.');
  }

  if (monto > saldo) {
    throw new Error('Fondos insuficientes.');
  }

  return saldo - monto;
}

const escenarios = [
  { saldo: 100000, monto: 20000 },
  { saldo: 100000, monto: 0 },
  { saldo: 100000, monto: 200000 },
  { saldo: '100000', monto: 10000 }
];

let exitos = 0;
let fallos = 0;

for (const escenario of escenarios) {
  try {
    const nuevoSaldo = retirar(escenario.saldo, escenario.monto);
    console.log('Retiro válido:', nuevoSaldo);
    exitos += 1;
  } catch (error) {
    if (error instanceof Error) {
      console.log('Error capturado:', error.message);
    } else {
      console.log('Error inesperado:', error);
    }
    fallos += 1;
  } finally {
    console.log('Operación finalizada.');
  }
}

console.log({ exitos, fallos });
