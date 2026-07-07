let contador = 0;
const boton = document.getElementById('contadorBtn');
const resultado = document.getElementById('resultado');

boton.addEventListener('click', () => {
  contador += 1;
  resultado.textContent = `Clicks: ${contador}`;
});
