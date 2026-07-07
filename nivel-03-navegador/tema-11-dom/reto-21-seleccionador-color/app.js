const input = document.getElementById('colorInput');
const boton = document.getElementById('aplicarBtn');
const caja = document.getElementById('caja');

boton.addEventListener('click', () => {
  caja.style.backgroundColor = input.value;
});
