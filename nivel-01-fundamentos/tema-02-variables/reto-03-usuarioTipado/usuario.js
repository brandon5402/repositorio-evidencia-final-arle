const id = 0; // no cambia porque es un identificador único del usuario
const nombreCompleto = "nop ing"; // no cambia porque es el nombre completo del usuario
const fechaRegistro = new Date("2023-01-01T00:00:00Z"); // no cambia porque es la fecha de registro del usuario

let puntosAcumulados = 0; // puede cambiar durante la vida del usuario
let estadoActivo = true; // puede cambiar durante la vida del usuario
let ultimoAcceso; // puede cambiar durante la vida del usuario

console.group("Información del usuario");
    console.log("ID: " + id + ", tipo: " + typeof id);
    console.log("Nombre completo: " + nombreCompleto + ", tipo: " + typeof nombreCompleto);
    console.log("Fecha de registro: " + fechaRegistro + ", tipo: " + typeof fechaRegistro);
    console.log("Puntos acumulados: " + puntosAcumulados + ", tipo: " + typeof puntosAcumulados);
    console.log("Estado activo: " + estadoActivo + ", tipo: " + typeof estadoActivo);
    console.log("Último acceso: " + ultimoAcceso + ", tipo: " + typeof ultimoAcceso + '\n');
console.groupEnd();

// nueva sesion
puntosAcumulados += 10;
estadoActivo = false;
ultimoAcceso = new Date();

// estado final
console.group("Información del usuario después de la nueva sesión");
    console.log("ID: " + id + ", tipo: " + typeof id);
    console.log("Nombre completo: " + nombreCompleto + ", tipo: " + typeof nombreCompleto);
    console.log("Fecha de registro: " + fechaRegistro + ", tipo: " + typeof fechaRegistro);
    console.log("Puntos acumulados: " + puntosAcumulados + ", tipo: " + typeof puntosAcumulados);
    console.log("Estado activo: " + estadoActivo + ", tipo: " + typeof estadoActivo);
    console.log("Último acceso: " + ultimoAcceso + ", tipo: " + typeof ultimoAcceso);
console.groupEnd();
