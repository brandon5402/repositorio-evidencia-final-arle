const relleno = document.querySelector('#relleno');
const barra = document.querySelector('.barra');
const texto = document.querySelector('#texto-progreso');
const boton = document.querySelector('#actualizarBtn');

function actualizarProgreso(valor) {
  const progreso = Math.min(100, Math.max(0, Number(valor) || 0));
  relleno.style.width = `${progreso}%`;
  relleno.classList.toggle('completo', progreso === 100);
  barra.setAttribute('aria-valuenow', String(progreso));
  texto.textContent = `${progreso}%`;
}

boton.addEventListener('click', () => actualizarProgreso(65));
actualizarProgreso(0);
