import { productos } from './datos.js';
import { filtrarProductos, ordenarProductos } from './serviciosCatalogo.js';
import { renderizarCatalogo } from './vistaCatalogo.js';

const contenedor = document.querySelector('#catalogo');
const filtro = document.querySelector('#filtro');

function actualizarCatalogo() {
  const categoria = filtro.value;
  const filtrados = filtrarProductos(productos, categoria);
  const ordenados = ordenarProductos(filtrados);
  renderizarCatalogo(contenedor, ordenados);
}

filtro.addEventListener('change', actualizarCatalogo);
actualizarCatalogo();
