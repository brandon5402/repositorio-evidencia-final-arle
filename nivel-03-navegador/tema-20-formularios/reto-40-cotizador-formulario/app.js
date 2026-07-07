const precios = {
  basico: 50000,
  premium: 90000,
  soporte: 15000,
  usuarioExtra: 6000
};

const formulario = document.querySelector('#cotizador');
const resumen = document.querySelector('#resumen');

function calcularCotizacion(datos) {
  const plan = datos.plan;
  const usuarios = Number(datos.usuarios) || 1;
  const duracion = Number(datos.duracion) || 1;
  const soporte = datos.soporte ? 1 : 0;
  const subtotal = precios[plan] * duracion + (Math.max(usuarios - 5, 0) * precios.usuarioExtra * duracion);
  const descuento = plan === 'premium' ? subtotal * 0.1 : 0;
  const total = subtotal + soporte * precios.soporte * duracion - descuento;

  return { subtotal, descuento, total, usuarios, duracion, soporte };
}

function renderizarResumen(datos) {
  const cotizacion = calcularCotizacion(datos);
  resumen.innerHTML = `
    <h2>Resumen</h2>
    <p>Plan: ${datos.plan}</p>
    <p>Usuarios: ${cotizacion.usuarios}</p>
    <p>Duración: ${cotizacion.duracion} meses</p>
    <p>Subtotal: ${cotizacion.subtotal.toLocaleString('es-CO', { style: 'currency', currency: 'COP' })}</p>
    <p>Descuento: ${cotizacion.descuento.toLocaleString('es-CO', { style: 'currency', currency: 'COP' })}</p>
    <p>Total: <strong>${cotizacion.total.toLocaleString('es-CO', { style: 'currency', currency: 'COP' })}</strong></p>
  `;
}

formulario.addEventListener('input', () => {
  const datos = Object.fromEntries(new FormData(formulario).entries());
  datos.soporte = formulario.querySelector('#soporte').checked;
  renderizarResumen(datos);
});

renderizarResumen({ plan: 'basico', usuarios: '5', duracion: '1', soporte: false });
