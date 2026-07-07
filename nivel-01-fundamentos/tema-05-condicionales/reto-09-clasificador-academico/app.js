function clasificarAcademico(nota, asistencia, entregas) {
  if (nota < 0 || nota > 5 || asistencia < 0 || asistencia > 100 || entregas < 0) {
    return 'Datos inválidos';
  }

  if (nota >= 4.5 && asistencia >= 90 && entregas >= 5) {
    return 'Excelente';
  }

  if (nota >= 3.5 && asistencia >= 80) {
    return 'Aprobado';
  }

  if (nota >= 2.5) {
    return 'Recuperación';
  }

  return 'Reprobado';
}

const casos = [
  [4.8, 95, 6],
  [3.7, 85, 4],
  [2.8, 78, 3],
  [1.9, 60, 2],
  [6, 110, 7]
];

casos.forEach((caso) => console.log(caso, '=>', clasificarAcademico(...caso)));
