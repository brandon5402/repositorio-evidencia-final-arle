const hoy = new Date();
const vencimientos = [
  new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + 3),
  new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + 10),
  new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - 2)
];

function diasRestantes(fecha) {
  const diferencia = fecha.getTime() - hoy.getTime();
  return Math.ceil(diferencia / (1000 * 60 * 60 * 24));
}

function estadoPorDias(dias) {
  if (dias < 0) return 'vencida';
  if (dias <= 3) return 'urgente';
  if (dias <= 7) return 'próxima';
  return 'estable';
}

const formato = new Intl.DateTimeFormat('es-CO', { dateStyle: 'medium' });
const tareas = vencimientos
  .map((fecha, index) => ({
    id: index + 1,
    fecha,
    dias: diasRestantes(fecha),
    estado: estadoPorDias(diasRestantes(fecha))
  }))
  .sort((a, b) => a.fecha - b.fecha);

console.table(tareas.map((tarea) => ({
  fecha: formato.format(tarea.fecha),
  dias: tarea.dias,
  estado: tarea.estado
})));
