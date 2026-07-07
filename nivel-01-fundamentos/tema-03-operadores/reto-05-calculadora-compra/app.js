const precioUnitario = 12000;
const cantidad = 3;
const descuento = 0.1;
const impuesto = 0.19;

const subtotal = precioUnitario * cantidad;
const valorDescuento = subtotal * descuento;
const baseGravable = subtotal - valorDescuento;
const impuestoAplicado = baseGravable * impuesto;
const total = baseGravable + impuestoAplicado;

let puntosCliente = 100;
puntosCliente += 15;

const envioGratis = total > 50000;
const beneficioPremium = envioGratis && puntosCliente > 100;

console.log('Subtotal:', subtotal.toFixed(2));
console.log('Descuento:', valorDescuento.toFixed(2));
console.log('Impuesto:', impuestoAplicado.toFixed(2));
console.log('Total:', total.toFixed(2));
console.log('Puntos:', puntosCliente);
console.log('Envío gratis:', envioGratis);
console.log('Beneficio premium:', beneficioPremium);
