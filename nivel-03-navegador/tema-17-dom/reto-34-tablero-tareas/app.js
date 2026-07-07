const tareas = [
  { id: 1, titulo: 'Preparar demo', prioridad: 'alta', completada: false },
  { id: 2, titulo: 'Revisar estilos', prioridad: 'media', completada: true },
  { id: 3, titulo: 'Subir cambios', prioridad: 'baja', completada: false }
];

const contenedor = document.querySelector('#tareas');
const estadoVacio = document.querySelector('#estado-vacio');

function renderizarTareas(lista) {
  contenedor.innerHTML = '';

  if (!lista.length) {
    estadoVacio.hidden = false;
    return;
  }

  estadoVacio.hidden = true;
  lista.forEach((tarea) => {
    const tarjeta = document.createElement('article');
    tarjeta.className = `tarjeta ${tarea.prioridad} ${tarea.completada ? 'completada' : ''}`;
    tarjeta.dataset.id = tarea.id;

    const titulo = document.createElement('h2');
    titulo.textContent = tarea.titulo;

    const estado = document.createElement('p');
    estado.textContent = tarea.completada ? 'Completada' : 'Pendiente';

    tarjeta.append(titulo, estado);
    contenedor.appendChild(tarjeta);
  });
}

renderizarTareas(tareas);
renderizarTareas([]);
renderizarTareas(tareas);
