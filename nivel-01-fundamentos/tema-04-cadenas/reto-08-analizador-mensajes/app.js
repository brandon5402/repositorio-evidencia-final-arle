let mensaje = '  Hola   mundo   mundo!!  ';
const palabrasProhibidas = ['malo', 'spam'];

const mensajeLimpio = mensaje.trim().replace(/\s+/g, ' ');
const longitudOriginal = mensaje.length;
const longitudLimpia = mensajeLimpio.length;
const contieneProhibidas = palabrasProhibidas.some((palabra) => mensajeLimpio.toLowerCase().includes(palabra));
const mensajeCensurado = mensajeLimpio.replace(/malo|spam/gi, '***');
const cantidadPalabras = mensajeLimpio.split(' ').filter(Boolean).length;

console.log({ longitudOriginal, longitudLimpia, contieneProhibidas, mensajeCensurado, cantidadPalabras });
