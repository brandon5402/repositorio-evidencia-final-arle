const formulario = document.querySelector('#formulario');
const input = document.querySelector('#productoInput');
const lista = document.querySelector('#lista');
const totales = document.querySelector('#totales');

let productos = [];
let siguienteId = 1;

function actualizarTotales() {
  const pendientes = productos.filter((producto) => !producto.completado).length;
  const completados = productos.filter((producto) => producto.completado).length;
  totales.textContent = `Pendientes: ${pendientes} | Completados: ${completados}`;
}

function renderizar() {
  lista.innerHTML = '';
  productos.forEach((producto) => {
    const item = document.createElement('li');
    item.className = producto.completado ? 'completado' : '';
    item.dataset.id = producto.id;

    const texto = document.createElement('span');
    texto.textContent = producto.nombre;

    const acciones = document.createElement('div');
    const completarBtn = document.createElement('button');
    completarBtn.textContent = producto.completado ? 'Desmarcar' : 'Completar';
    completarBtn.dataset.action = 'toggle';

    const eliminarBtn = document.createElement('button');
    eliminarBtn.textContent = 'Eliminar';
    eliminarBtn.dataset.action = 'delete';

    acciones.append(completarBtn, eliminarBtn);
    item.append(texto, acciones);
    lista.appendChild(item);
  });

  actualizarTotales();
}

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const nombre = input.value.trim();
  if (!nombre) return;

  productos.push({ id: siguienteId++, nombre, completado: false });
  input.value = '';
  renderizar();
});

lista.addEventListener('click', (evento) => {
  const boton = evento.target.closest('button');
  if (!boton) return;

  const item = evento.target.closest('li');
  if (!item) return;

  const id = Number(item.dataset.id);
  const producto = productos.find((elemento) => elemento.id === id);
  if (!producto) return;

  if (boton.dataset.action === 'toggle') {
    producto.completado = !producto.completado;
  }

  if (boton.dataset.action === 'delete') {
    productos = productos.filter((elemento) => elemento.id !== id);
  }

  renderizar();
});

renderizar();
