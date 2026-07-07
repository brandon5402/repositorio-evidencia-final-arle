const integrantesBase = ['Sofía', 'Mateo'];
const integrantesExtra = ['Camila', 'Juan'];
const equipoCompleto = [...integrantesBase, ...integrantesExtra];

const perfilBase = { rol: 'desarrollador', activo: true };
const perfilAsignado = { ...perfilBase, rol: 'lider' };

function registrarHabilidades(nombre, ...habilidades) {
  const habilidadesUnicas = [...new Set(habilidades)];
  return { nombre, habilidades: habilidadesUnicas };
}

const perfilHabilidades = registrarHabilidades('Nora', 'JavaScript', 'Testing', 'JavaScript');
const equipoCopia = [...equipoCompleto];
equipoCopia.push('Diana');

console.log({ equipoCompleto, perfilAsignado, perfilHabilidades, equipoCopia });
