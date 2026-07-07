const input = document.getElementById('mensajeInput');
const boton = document.getElementById('guardarBtn');
const salida = document.getElementById('mensajeGuardado');

boton.addEventListener('click', () => {
  const mensaje = input.value.trim();
  if (!mensaje) {
    salida.textContent = 'Escribe un mensaje';
    return;
  }

  localStorage.setItem('recordatorio', mensaje);
  salida.textContent = 'Recordatorio guardado';
});

const guardado = localStorage.getItem('recordatorio');
if (guardado) {
  salida.textContent = `Último recordatorio: ${guardado}`;
}
