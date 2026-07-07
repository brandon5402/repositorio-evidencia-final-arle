function calcularSubtotal(precio, cantidad) {
  return precio * cantidad;
}

const calcularDescuento = function (subtotal, porcentaje = 0.1) {
  return subtotal * porcentaje;
};

const calcularImpuesto = (subtotal, porcentaje = 0.19) => subtotal * porcentaje;

function crearResumenFactura(producto, descuento = 0.1, impuesto = 0.19) {
  const subtotal = calcularSubtotal(producto.precio, producto.cantidad);
  const descuentoAplicado = calcularDescuento(subtotal, descuento);
  const impuestoAplicado = calcularImpuesto(subtotal, impuesto);
  const total = subtotal - descuentoAplicado + impuestoAplicado;

  return { subtotal, descuentoAplicado, impuestoAplicado, total };
}

const factura1 = crearResumenFactura({ precio: 10000, cantidad: 2 });
const factura2 = crearResumenFactura({ precio: 15000, cantidad: 1 }, 0.2);
const factura3 = crearResumenFactura({ precio: 5000, cantidad: 4 }, 0.05, 0.16);

console.table([factura1, factura2, factura3]);
