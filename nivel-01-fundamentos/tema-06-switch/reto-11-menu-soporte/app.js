function procesarSolicitud(opcion) {
  switch (opcion) {
    case 1:
    case 2:
      return { area: 'Soporte', prioridad: 'Alta', tiempo: '30 min' };
    case 3:
    case 4:
      return { area: 'Desarrollo', prioridad: 'Media', tiempo: '2 h' };
    case 5:
      return { area: 'Seguridad', prioridad: 'Alta', tiempo: '1 h' };
    default:
      return { area: 'Mesa de ayuda', prioridad: 'Baja', tiempo: '4 h' };
  }
}

console.log(procesarSolicitud(1));
console.log(procesarSolicitud(6));
