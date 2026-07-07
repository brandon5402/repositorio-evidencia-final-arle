function obtenerEtiquetaBateria(porcentaje) {
  if (porcentaje >= 80) return 'Alta';
  if (porcentaje >= 50) return 'Media';
  if (porcentaje >= 20) return 'Baja';
  return 'Crítica';
}

const bateria = obtenerEtiquetaBateria(85);
const conexion = true ? 'Conectado' : 'Desconectado';
const progreso = 100 === 100 ? 'Completado' : 'En curso';

console.log(`Batería: ${bateria}`);
console.log(`Conexión: ${conexion}`);
console.log(`Progreso: ${progreso}`);
