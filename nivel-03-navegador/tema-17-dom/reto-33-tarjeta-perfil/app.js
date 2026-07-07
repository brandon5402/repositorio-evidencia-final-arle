const perfil = {
  nombre: 'Valentina Ruiz',
  rol: 'Desarrolladora Frontend',
  ciudad: 'Medellín',
  biografia: 'Apasionada por construir experiencias claras y accesibles.',
  habilidades: ['HTML', 'CSS', 'JavaScript', 'Accesibilidad']
};

const nombre = document.querySelector('#nombre');
const rol = document.querySelector('#rol');
const ciudad = document.querySelector('#ciudad');
const biografia = document.querySelector('#biografia');
const avatar = document.querySelector('#avatar');
const habilidades = document.querySelector('#habilidades');

nombre.textContent = perfil.nombre;
rol.textContent = perfil.rol;
ciudad.textContent = perfil.ciudad;
biografia.textContent = perfil.biografia;
avatar.src = 'avatar.png';
avatar.alt = `${perfil.nombre} avatar`;

perfil.habilidades.forEach((habilidad) => {
  const item = document.createElement('li');
  item.textContent = habilidad;
  habilidades.appendChild(item);
});
