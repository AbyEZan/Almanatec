/* Configuración del grupo. Para un grupo nuevo, cambia solo este archivo. */
const CONFIG = {
  id: "1a-2026b",              // distinto para cada grupo o semestre
  nombre: "Almanatec",
  grupo: "1A",
  periodo: "ago–dic 2026",
  materiaProyecto: "Desarrollo Sustentable",

  // Horario: cada fila es una hora a partir de horaInicio
  horaInicio: 7,
  dias: ["Lun", "Mar", "Mié", "Jue", "Vie"],   // en orden desde el lunes
  // clave: [nombre, color de la casilla, color del texto (opcional)]
  materias: {
    I: ["Inglés", "#ffff00", "#006b2d"],
    T: ["Tutoría", "#ffff00", "#b00000"],
    C: ["Cálculo Dif.", "#b8cce4"],
    E: ["Estruct. Discretas", "#b7dee8"],
    H: ["Comunic. Humana", "#d8e4bc"],
    F: ["Fund. Ciberseg.", "#c4bd97"],
    D: ["Desarr. Sustent.", "#ffff00"],
    A: ["Taller de Ética", "#fcd5b4"],
    R: ["Receso", "#daeef3"]
  },
  libres: ["R"],               // claves que no cuentan como clase
  // "clave:salón" separados por |, vacío si no hay clase
  horario: [
    "I:Lab 1|I:Lab 1|I:Lab 1|I:Salón 1|I:Lab 1",
    "C:ISC 1|E:ISC 1|H:ISC 2|I:Salón 1|C:ISC 1",
    "T:ISC 2|E:ISC 1|H:ISC 2|F:ISC 1|C:ISC 1",
    "R|R|F:Cómp. 4|R|D:Cómp. 3",
    "F:Cómp. 2|D:Cómp. 3|F:Cómp. 4|D:Cómp. 4|",
    "F:Cómp. 2|D:Cómp. 3|R|D:Cómp. 4|",
    "E:Cómp. 4|A:ISC 2|C:Cómp. 3|A:Cómp. 4|",
    "E:Cómp. 4|A:ISC 2|C:Cómp. 3|A:Cómp. 4|",
    "H:ISC 2||||"
  ],

  // Textos de la sección Proyecto
  problema: "Las tareas, exámenes, avisos y el horario pueden quedar dispersos entre mensajes, fotos y apuntes. Almanatec propone reunirlos en un solo lugar.",
  aportes: [
    ["Ambiental", "Menos impresiones de horarios y avisos."],
    ["Social", "Acceso a la misma información para el grupo."],
    ["Económico", "Menos gasto en copias."]
  ],
  ods: [
    ["ODS 4", "Educación de calidad."],
    ["ODS 12", "Producción y consumo responsables."]
  ]
};
