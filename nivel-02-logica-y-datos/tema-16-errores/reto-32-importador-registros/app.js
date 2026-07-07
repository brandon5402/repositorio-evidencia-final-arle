const registros = [
  { nombre: 'Ana', correo: 'ana@example.com', edad: 30 },
  { nombre: 'Luis', correo: 'luis@ejemplo', edad: 15 },
  { nombre: 'Marta', correo: 'marta@example.com', edad: 28 },
  { nombre: '', correo: 'carlos@example.com', edad: 22 }
];

function validarRegistro(registro) {
  if (typeof registro.nombre !== 'string' || registro.nombre.trim() === '') {
    throw new Error('Nombre inválido');
  }

  if (typeof registro.correo !== 'string' || !registro.correo.includes('@')) {
    throw new Error('Correo inválido');
  }

  if (typeof registro.edad !== 'number' || registro.edad < 18) {
    throw new Error('Edad inválida');
  }

  return { ...registro, nombre: registro.nombre.trim(), correo: registro.correo.toLowerCase() };
}

const validos = [];
const errores = [];

registros.forEach((registro, index) => {
  try {
    validos.push(validarRegistro(registro));
  } catch (error) {
    errores.push({ index, registro, mensaje: error.message });
  }
});

const porcentaje = registros.length ? (validos.length / registros.length) * 100 : 0;
console.log({ validos, errores, porcentaje: porcentaje.toFixed(2) + '%' });
