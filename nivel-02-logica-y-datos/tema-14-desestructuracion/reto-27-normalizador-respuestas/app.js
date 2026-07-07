const respuesta = {
  usuario: { nombre: 'Laura', id: 42 },
  contacto: { email: 'laura@example.com' },
  ubicacion: { ciudad: 'Bogotá' },
  roles: ['admin', 'editor'],
  metadatos: { activo: true, ultimoAcceso: '2026-01-10' }
};

const {
  usuario: { nombre, id: usuarioId },
  contacto: { email },
  ubicacion: { ciudad },
  telefono = 'No registrado',
  ...resto
} = respuesta;

const vista = {
  nombre,
  usuarioId,
  email,
  ciudad,
  telefono,
  metadatos: resto.metadatos
};

console.log(vista);
