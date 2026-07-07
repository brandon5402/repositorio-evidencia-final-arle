const formulario = document.querySelector('#formulario');
const resumen = document.querySelector('#resumen');
const campos = ['nombre', 'correo', 'edad', 'terminos'];

function limpiarErrores() {
  campos.forEach((campo) => {
    const elemento = document.querySelector(`[data-error-for="${campo}"]`);
    if (elemento) elemento.textContent = '';
  });
}

function validarFormulario(datos) {
  const errores = {};

  if (!datos.nombre.trim()) errores.nombre = 'El nombre es obligatorio.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo.trim())) errores.correo = 'Correo inválido.';
  if (Number(datos.edad) < 18) errores.edad = 'Debes ser mayor de edad.';
  if (!datos.terminos) errores.terminos = 'Debes aceptar los términos.';

  return errores;
}

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  limpiarErrores();

  const datos = Object.fromEntries(new FormData(formulario).entries());
  datos.nombre = datos.nombre?.trim() ?? '';
  datos.correo = datos.correo?.trim().toLowerCase() ?? '';
  datos.edad = datos.edad ?? '';
  datos.terminos = formulario.querySelector('#terminos').checked;

  const errores = validarFormulario(datos);
  if (Object.keys(errores).length) {
    Object.entries(errores).forEach(([campo, mensaje]) => {
      const elemento = document.querySelector(`[data-error-for="${campo}"]`);
      if (elemento) elemento.textContent = mensaje;
    });
    resumen.textContent = '';
    return;
  }

  resumen.textContent = `Registro válido para ${datos.nombre} (${datos.correo}).`;
});
