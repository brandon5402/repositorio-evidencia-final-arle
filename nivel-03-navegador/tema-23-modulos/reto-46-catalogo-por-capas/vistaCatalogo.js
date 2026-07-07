export function renderizarCatalogo(contenedor, productos) {
  contenedor.innerHTML = '';

  if (!productos.length) {
    contenedor.innerHTML = '<p>No hay productos disponibles.</p>';
    return;
  }

  const lista = document.createElement('ul');
  productos.forEach((producto) => {
    const item = document.createElement('li');
    item.textContent = `${producto.nombre} - ${producto.categoria} - $${producto.precio}`;
    lista.appendChild(item);
  });

  contenedor.appendChild(lista);
}
