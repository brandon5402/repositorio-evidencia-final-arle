const secreto = 7;
const intentos = [3, 8, 7, 'x', 5, 2];
let intentosValidos = 0;
let intentosInvalidos = 0;
let encontrado = false;

let index = 0;
while (index < intentos.length && !encontrado) {
  const intento = intentos[index];
  index += 1;

  if (typeof intento !== 'number') {
    intentosInvalidos += 1;
    continue;
  }

  intentosValidos += 1;
  if (intento === secreto) {
    encontrado = true;
    break;
  }

  console.log(intento > secreto ? 'Menor' : 'Mayor');
}

console.log({ encontrado, intentosValidos, intentosInvalidos });
