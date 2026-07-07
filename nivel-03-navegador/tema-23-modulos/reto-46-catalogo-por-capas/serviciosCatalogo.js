export function filtrarProductos(productos, categoria) {
  return productos.filter((producto) => !categoria || producto.categoria === categoria);
}

export function ordenarProductos(productos, orden = 'asc') {
  const copia = [...productos];
  return copia.sort((a, b) => (orden === 'desc' ? b.precio - a.precio : a.precio - b.precio));
}
