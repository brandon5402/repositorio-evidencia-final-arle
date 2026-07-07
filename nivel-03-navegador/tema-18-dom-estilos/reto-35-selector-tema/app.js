const botones = document.querySelectorAll('button');
const textoTema = document.querySelector('#tema-activo');

function aplicarTema(tema) {
  document.body.classList.remove('tema-oscuro', 'tema-alto-contraste');
  if (tema === 'oscuro') document.body.classList.add('tema-oscuro');
  if (tema === 'alto-contraste') document.body.classList.add('tema-alto-contraste');

  botones.forEach((boton) => {
    const activo = boton.dataset.tema === tema;
    boton.setAttribute('aria-pressed', String(activo));
  });

  textoTema.textContent = `Tema activo: ${tema}`;
}

botones.forEach((boton) => {
  boton.addEventListener('click', () => aplicarTema(boton.dataset.tema));
});

aplicarTema('claro');
