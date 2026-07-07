const formulario = document.querySelector('#formulario');
const input = document.querySelector('#notaInput');
const lista = document.querySelector('#listaNotas');
const limpiarBtn = document.querySelector('#limpiarBtn');

const clave = 'notasPersistentes';

function leerNotas() {
  try {
    const datos = localStorage.getItem(clave);
    return datos ? JSON.parse(datos) : [];
  } catch {
    return [];
  }
}

function guardarNotas(notas) {
  localStorage.setItem(clave, JSON.stringify(notas));
}

function renderizar() {
  const notas = leerNotas();
  lista.innerHTML = '';
  notas.forEach((nota) => {
    const item = document.createElement('li');
    item.textContent = nota.texto;
    lista.appendChild(item);
  });
}

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const texto = input.value.trim();
  if (!texto) return;

  const notas = leerNotas();
  notas.push({ id: Date.now(), texto });
  guardarNotas(notas);
  input.value = '';
  renderizar();
});

limpiarBtn.addEventListener('click', () => {
  if (window.confirm('¿Borrar todas las notas?')) {
    localStorage.removeItem(clave);
    renderizar();
  }
});

renderizar();
