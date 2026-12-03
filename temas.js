/* Temas por fecha. Fechas en formato "MM-DD".
   colores: [oscuro (barra y portada), acento, brillante] */
const FIESTAS = [
  { de: "01-01", a: "01-01", saludo: "¡Feliz Año Nuevo!",              colores: ["#14132b", "#6b4fc4", "#ffd75e"] },
  { de: "01-06", a: "01-06", saludo: "Día de Reyes",                   colores: ["#231640", "#7a3fb0", "#f5c542"] },
  { de: "02-02", a: "02-02", saludo: "Día de la Candelaria",           colores: ["#2b2410", "#8a6414", "#f2d675"] },
  { de: "02-14", a: "02-14", saludo: "Día del Amor y la Amistad",      colores: ["#3a0d1e", "#c2255c", "#ff9ebb"] },
  { de: "02-24", a: "02-24", saludo: "Día de la Bandera",              colores: ["#0c2a1c", "#a3192b", "#7fe0a7"] },
  { de: "03-08", a: "03-08", saludo: "Día Internacional de la Mujer",  colores: ["#25133a", "#7b3fa8", "#d6a8ff"] },
  { de: "03-21", a: "03-21", saludo: "Natalicio de Benito Juárez",     colores: ["#1c1c1c", "#6e4b2a", "#e3c08d"] },
  { de: "04-30", a: "04-30", saludo: "Día del Niño y de la Niña",      colores: ["#10283f", "#c2520a", "#ffd23f"] },
  { de: "05-01", a: "05-01", saludo: "Día del Trabajo",                colores: ["#2a1210", "#b3261e", "#ffb4a8"] },
  { de: "05-05", a: "05-05", saludo: "Batalla de Puebla",              colores: ["#0c2a1c", "#a3192b", "#7fe0a7"] },
  { de: "05-10", a: "05-10", saludo: "Día de las Madres",              colores: ["#35122b", "#a8327c", "#ffb3dd"] },
  { de: "05-15", a: "05-15", saludo: "Día del Maestro y la Maestra",   colores: ["#122b2b", "#0f6f6f", "#8fe3d6"] },
  { de: "05-23", a: "05-23", saludo: "Día del Estudiante",             colores: ["#101f3d", "#2b55c9", "#ffd75e"] },
  { de: "09-13", a: "09-16", saludo: "Fiestas Patrias: ¡Viva México!", colores: ["#006341", "#c8102e", "#ffffff"] },
  { de: "10-31", a: "11-02", saludo: "Día de Muertos",                 colores: ["#24102f", "#b84a00", "#ffab2e"] },
  { de: "11-20", a: "11-20", saludo: "Revolución Mexicana",            colores: ["#2b1d12", "#8c3b1f", "#e8c27a"] },
  { de: "12-12", a: "12-12", saludo: "Día de la Virgen de Guadalupe",  colores: ["#0f2b33", "#12705f", "#f2cf63"] },
  { de: "12-16", a: "12-23", saludo: "Temporada de posadas",           colores: ["#2a1030", "#a3276b", "#ffd45c"] },
  { de: "12-24", a: "12-26", saludo: "¡Feliz Navidad!",                colores: ["#0d2b1d", "#b3202c", "#f6d776"] },
  { de: "12-31", a: "12-31", saludo: "¡Feliz fin de año!",             colores: ["#14132b", "#6b4fc4", "#ffd75e"] }
];

/* Estaciones (hemisferio norte, fechas aproximadas): qué cae en la página Proyecto */
const dibujo = (cuerpo) => "url(\"data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">' + cuerpo + "</svg>") + "\")";
const ESTACIONES = [
  { desde: "03-20", nombre: "primavera", figuras: ["#f48fb1", "#f8bbd0", "#ec6f9c"].map(c =>
      dibujo('<path fill="' + c + '" d="M16 30C4 22 4 8 11 3l5 5 5-5c7 5 7 19-5 27z"/>')) },
  { desde: "06-21", nombre: "verano", figuras: [
      dibujo('<g stroke="#8d8a7a" stroke-width="1" fill="none"><path d="M16 14v13M16 14L4 9M16 14L8 4M16 14L16 2M16 14l8-10M16 14l12-5M16 14L3 15M16 14h13"/></g><ellipse cx="16" cy="28" rx="1.8" ry="3.5" fill="#8a6d3b"/>')] },
  { desde: "09-22", nombre: "otoño", figuras: ["#c8641e", "#a4501b", "#d99a2b"].map(c =>
      dibujo('<path fill="' + c + '" d="M27 3C12 4 3 13 7 25c13 3 21-6 20-22z"/><path stroke="#5d3514" stroke-width="1.4" fill="none" stroke-linecap="round" d="M3 30C10 21 16 15 24 7M12 20l-1-7M16 16l7 1"/>')) },
  { desde: "12-21", nombre: "invierno", figuras: [
      dibujo('<g stroke="#6faedb" stroke-width="2" stroke-linecap="round" fill="none"><path d="M16 2v28M4 9l24 14M4 23L28 9M12 4l4 4 4-4M12 28l4-4 4 4"/></g>')] }
];
