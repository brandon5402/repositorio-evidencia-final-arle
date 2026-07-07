const formulario = document.querySelector('#formulario');
const aviso = document.querySelector('#aviso');
const camposPermitidos = ['nombre', 'email', 'telefono'];
const clave = 'borradorFormulario';

function leerBorrador() {
  try {
    return JSON.parse(sessionStorage.getItem(clave) || '{}');
  } catch {
    return {};
  }
}

function guardarBorrador() {
  const datos = Object.fromEntries(new FormData(formulario).entries());
  const filtrado = Object.fromEntries(
    Object.entries(datos).filter(([claveCampo]) => camposPermitidos.includes(claveCampo))
  );
  sessionStorage.setItem(clave, JSON.stringify(filtrado));
}

function restaurarBorrador() {
  const borrador = leerBorrador();
  camposPermitidos.forEach((campo) => {
    const input = formulario.elements[campo];
    if (input && borrador[campo]) {
      input.value = borrador[campo];
    }
  });
}

formulario.addEventListener('input', guardarBorrador);
formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  sessionStorage.removeItem(clave);
  aviso.textContent = 'Formulario completado. El borrador se eliminó.';
  formulario.reset();
});

restaurarBorrador();
