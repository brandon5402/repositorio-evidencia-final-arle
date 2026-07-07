let nombre = "Brandon Ospina";
let ciudad = "Armenia";
let programaAcademico = "Ingenieria de Sistemas";
let metaDeAprendizaje = "Aprender a programar en JavaScript";

let Tecnologias = ["JavaScript", "React", "Node.js", "Java", "C#"];

console.log("Hola, mi nombre es " + nombre + ", vivo en " + ciudad + " y estudio " + programaAcademico + ". Mi meta de aprendizaje es: " + metaDeAprendizaje + ".");

console.table({ nombre, ciudad, programaAcademico, metaDeAprendizaje, Tecnologias });
console.warn("Esta es una advertencia."); // es amarillo
console.info("Esta es una información."); // tiene un icono de información

console.log("%cvoliar japa = vida buena :)", "font-family: 'Comic Sans MS'; color: white; font-size: 20px; font-weight: bold; background-color: #000; padding: 5px; border-radius: 5px;");