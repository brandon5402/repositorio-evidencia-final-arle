export default function formatearResultado(valor) {
  return new Intl.NumberFormat('es-CO', { maximumFractionDigits: 2 }).format(valor);
}
