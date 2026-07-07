const tareas = ['Estudiar', 'Ejercitar', 'Repasar'];

function agregarTarea(tarea) {
  tareas.push(tarea);
}

function completarTarea(index) {
  if (index >= 0 && index < tareas.length) {
    tareas.splice(index, 1);
  }
}

function listarTareas() {
  console.log(tareas);
}

agregarTarea('Leer');
completarTarea(1);
listarTareas();
