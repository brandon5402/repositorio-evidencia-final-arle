let contador = 0;
const incrementarBtn = document.querySelector('#incrementarBtn');
const disminuirBtn = document.querySelector('#disminuirBtn');
const reiniciarBtn = document.querySelector('#reiniciarBtn');
const contadorTexto = document.querySelector('#contador');
const ultimoEventoTexto = document.querySelector('#ultimo-evento');

function actualizarInterfaz() {
  contadorTexto.textContent = contador;
  disminuirBtn.disabled = contador === 0;
}

function cambiarContador(valor, evento) {
  contador = Math.max(0, contador + valor);
  ultimoEventoTexto.textContent = `Último evento: ${evento}`;
  actualizarInterfaz();
}

function manejarTeclado(evento) {
  if (evento.key === '+') cambiarContador(1, 'teclado +');
  if (evento.key === '-') cambiarContador(-1, 'teclado -');
  if (evento.key === 'Escape') cambiarContador(-contador, 'teclado Escape');
}

incrementarBtn.addEventListener('click', () => cambiarContador(1, 'botón +'));
disminuirBtn.addEventListener('click', () => cambiarContador(-1, 'botón -'));
reiniciarBtn.addEventListener('click', () => cambiarContador(-contador, 'botón reiniciar'));
document.addEventListener('keydown', manejarTeclado);

actualizarInterfaz();
