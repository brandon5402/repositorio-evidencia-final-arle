const boton = document.querySelector('#ubicacionBtn');
const input = document.querySelector('#ciudadInput');
const estado = document.querySelector('#estado');

boton.addEventListener('click', () => {
  estado.textContent = 'Solicitando ubicación...';

  if (!navigator.geolocation) {
    estado.textContent = 'Geolocalización no soportada.';
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (posicion) => {
      const { latitude, longitude } = posicion.coords;
      estado.textContent = `Ubicación detectada: ${latitude}, ${longitude}`;
    },
    (error) => {
      const mensajes = {
        1: 'Permiso denegado.',
        2: 'Posición no disponible.',
        3: 'Tiempo de espera agotado.'
      };
      estado.textContent = mensajes[error.code] || 'Error desconocido.';
    }
  );
});

input.addEventListener('change', () => {
  const ciudad = input.value.trim();
  if (ciudad) {
    estado.textContent = `Alternativa manual: ${ciudad}`;
  }
});
