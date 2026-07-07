'use strict';

const globalValue = 'global';

function mostrarAlcance() {
  const functionValue = 'función';
  if (true) {
    const blockValue = 'bloque';
    console.log({ globalValue, functionValue, blockValue });
  }
}

mostrarAlcance();
