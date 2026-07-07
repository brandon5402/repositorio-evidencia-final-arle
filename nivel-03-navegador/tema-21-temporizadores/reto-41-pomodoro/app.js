const tiempoTexto = document.querySelector('#tiempo');
const faseTexto = document.querySelector('#fase');
const iniciarBtn = document.querySelector('#iniciarBtn');
const pausarBtn = document.querySelector('#pausarBtn');
const reiniciarBtn = document.querySelector('#reiniciarBtn');

let tiempoRestante = 25 * 60;
let fase = 'Trabajo';
let intervalo = null;

function formatearTiempo(segundos) {
  const minutos = Math.floor(segundos / 60).toString().padStart(2, '0');
  const segundos = (segundos % 60).toString().padStart(2, '0');
  return `${minutos}:${segundos}`;
}

function renderizar() {
  tiempoTexto.textContent = formatearTiempo(tiempoRestante);
  faseTexto.textContent = fase;
}

function iniciarTemporizador() {
  if (intervalo) return;

  intervalo = window.setInterval(() => {
    tiempoRestante -= 1;
    if (tiempoRestante <= 0) {
      fase = fase === 'Trabajo' ? 'Descanso' : 'Trabajo';
      tiempoRestante = fase === 'Trabajo' ? 25 * 60 : 5 * 60;
    }
    renderizar();
  }, 1000);
}

function pausarTemporizador() {
  if (intervalo) {
    window.clearInterval(intervalo);
    intervalo = null;
  }
}

function reiniciarTemporizador() {
  pausarTemporizador();
  fase = 'Trabajo';
  tiempoRestante = 25 * 60;
  renderizar();
}

iniciarBtn.addEventListener('click', iniciarTemporizador);
pausarBtn.addEventListener('click', pausarTemporizador);
reiniciarBtn.addEventListener('click', reiniciarTemporizador);

renderizar();
