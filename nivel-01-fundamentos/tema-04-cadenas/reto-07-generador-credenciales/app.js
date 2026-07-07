let nombreCompleto = '  ana   garcía  ';
const codigo = '20240615';

const nombreNormalizado = nombreCompleto.trim().toLowerCase();
const partes = nombreNormalizado.split(' ');
const primerNombre = partes[0].charAt(0).toUpperCase() + partes[0].slice(1);
const primerApellido = partes[1] ? partes[1].charAt(0).toUpperCase() + partes[1].slice(1) : 'X';
const usuario = `${primerNombre.charAt(0)}${primerApellido}${codigo.slice(-4)}`.toLowerCase();
const correo = `${usuario}@universidad.edu.co`;

console.log(`Nombre normalizado: ${primerNombre} ${primerApellido}`);
console.log(`Usuario: ${usuario}`);
console.log(`Correo: ${correo}`);
