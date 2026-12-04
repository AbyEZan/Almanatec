# Almanatec

Proyecto integrador para la materia de **Desarrollo Sustentable**

| Dato | Información |
|---|---|
| Institución | Instituto Tecnológico de Huejutla (TecNM) |
| Carrera | Ingeniería en Ciberseguridad |
| Grupo y periodo | 1A, agosto–diciembre 2026 |
| Docente | Wendy Joseline Alonso del Angel |
| Integrantes | Eber Abimael Salinas Santos,Andrew Alexander Salinas Prado,Angel Yaen Reyes Mendez,Bayron Guillermo Fernández flores,Alan Hernández Martínez |

## ¿Qué es un proyecto integrador?

Es una estrategia de aprendizaje del Tecnológico Nacional de México. Consiste en un conjunto de actividades relacionadas, con inicio, desarrollo y cierre, para identificar, interpretar, argumentar y **resolver un problema del contexto**. Con ello se desarrollan las competencias del perfil de egreso y se pueden unir conocimientos de varias asignaturas.

Puede ser de dos tipos:

- **Formativo:** desarrolla y evalúa competencias al resolver un problema.
- **Resolutivo:** busca dar una solución a un sector (gobierno, industria, comercio o servicios) con un producto.

Almanatec se plantea como un proyecto **formativo**, aplicado a un problema de nuestro salón.

## Problema

La información escolar (tareas, exámenes, avisos y horario) puede quedar dispersa entre mensajes, fotos y apuntes. Esto dificulta consultarla y puede provocar olvidos o copias impresas repetidas.

## Objetivos

**General:** desarrollar una página web que organice las actividades escolares del grupo y relacionar su uso con el desarrollo sustentable.

**Específicos:**

- Reunir en un solo lugar el horario, las tareas, el calendario y los avisos.
- Facilitar la consulta desde celular y computadora.
- Reducir la necesidad de imprimir horarios y avisos.
- Mantener fuera de la publicación los datos de asistencia y calificaciones.

## Relación con el desarrollo sustentable

El desarrollo sustentable busca cubrir las necesidades del presente sin comprometer las de las generaciones futuras.

| Dimensión | Aporte esperado | Cómo se puede medir |
|---|---|---|
| Ambiental | Menos impresiones de horarios y avisos | Hojas impresas antes y después |
| Social | Acceso a la misma información para el grupo | Encuesta sobre facilidad de consulta y olvidos |
| Económica | Menos gasto en copias; alojamiento sin costo en GitHub Pages | Gasto en copias antes y después |

**Objetivos de Desarrollo Sostenible relacionados:** ODS 4 (Educación de calidad) y ODS 12 (Producción y consumo responsables).

**Limitaciones:** lo digital también consume energía y requiere un dispositivo e internet. Los aportes de la tabla son esperados y todavía no se han medido.

## La solución

- Horario semanal que se llena de color conforme pasan las clases.
- Pantalla «Hoy» con la clase actual, resumen, tareas, calendario y avisos.
- Interfaz de aplicación con navegación inferior.
- Modo editor con asistencia, calificaciones y lista del grupo, guardados solo en el navegador de quien edita.
- Diseño adaptado a celular y computadora.

**Tecnologías:** HTML, CSS y JavaScript, sin servidor propio. Desde la versión 0.9, base de datos e inicio de sesión con Firebase (opcional).

## Base de datos e inicio de sesión (versión 0.9)

Con Firebase, las tareas, el calendario y los avisos se guardan en la nube y el grupo los ve al instante, sin subir `datos.json`. Cualquiera consulta sin cuenta; solo los editores inician sesión con correo y contraseña. Asistencia, calificaciones y lista del grupo quedan en una zona privada que las reglas de Firestore solo dejan leer a los editores.

1. Crea un proyecto en [console.firebase.google.com](https://console.firebase.google.com) y registra una **app web**. Copia el objeto `firebaseConfig` en `firebase-config.js`.
2. **Authentication → Sign-in method:** activa *Correo electrónico/contraseña*.
3. **Authentication → Settings → Authorized domains:** agrega `tuusuario.github.io`.
4. **Authentication → Users → Add user:** crea la cuenta del editor y copia su **UID**.
5. **Firestore Database:** créala en modo producción y, en la pestaña **Reglas**, pega `firestore.rules` cambiando `PEGA_AQUI_EL_UID_DEL_EDITOR` por el UID. Publica las reglas.
6. Sube los cambios a GitHub. Abre la página con `#editar` o ve a **Más → Iniciar sesión (editores)**.
7. Para pasar lo que ya tenías a la nube: **Más → Importar a la nube** y elige tu `datos.json` o un respaldo privado.

La `apiKey` de Firebase es pública por diseño. La seguridad la dan las reglas: si las dejas con el UID de ejemplo, nadie podrá escribir. No compartas el correo y la contraseña del editor.

## Fases del proyecto

| Fase | Actividades | Estado |
|---|---|---|
| 1. Datos generales | Antecedentes, nombre, materia, docente y equipo | Falta registrar al equipo |
| 2. Identificación | Problema y objetivos | Propuesta en este documento |
| 3. Competencias y productos | Definir las competencias que se trabajan y los entregables | Pendiente |
| 4. Planeación | Calendario de actividades y responsables | Pendiente |
| 5. Seguimiento y retroalimentación | Desarrollo de la página, pruebas y observaciones del docente | En proceso |
| 6. Evaluación y entrega | Medir resultados y presentar el producto final | Pendiente |

## Uso

- **Consulta:** abre el enlace publicado en GitHub Pages.
- **Edición:** agrega `#editar` al final del enlace.
- **Publicación:** descarga `datos.json` desde el modo editor y reemplázalo en el repositorio.

`#editar` no es una contraseña: los cambios de cada persona se quedan en su navegador. No subas al repositorio el respaldo privado ni datos personales.

| Archivo | Contenido |
|---|---|
| `index.html` | La página completa |
| `config.js` | Datos del grupo: nombre, periodo, materias, horario y textos del proyecto |
| `datos.json` | Tareas, calendario y avisos publicados (modo sin nube) |
| `firebase-config.js` | Datos de conexión de Firebase; con `null` se usa el modo sin nube |
| `nube.js` | Conexión con Firebase Auth y Firestore |
| `firestore.rules` | Reglas de seguridad que se pegan en la consola de Firebase |
| `README.md` | Descripción del proyecto |

## Adaptar a un grupo nuevo

1. Guarda el respaldo privado del grupo anterior.
2. Edita `config.js`. Cambia `id`, `grupo`, `periodo`, `materias`, `horario` y los textos del proyecto.
3. Reemplaza `datos.json` por: `{"actualizado":0,"tareas":{},"eventos":{},"avisos":{}}`
4. Actualiza este README con los datos del nuevo grupo.

## Instalar como aplicación

Abre la página publicada en GitHub Pages.

- **Android (Chrome):** botón **Instalar**, o menú ⋮ → **Instalar app** o **Agregar a pantalla principal**.
- **iPhone o iPad (Safari):** **Compartir** → **Agregar a inicio**.
- **Computadora (Chrome o Edge):** botón **Instalar** o icono de instalar en la barra de direcciones.

Después de abrirla una vez con internet, también funciona sin conexión con la última información descargada.

Archivos de la aplicación: `manifest.webmanifest`, `sw.js` y los iconos `icono-*.png`.

## Referencias

- [Proyecto integrador en el TecNM, artículo en *Educateconciencia*](https://tecnocientifica.com.mx/educateconciencia/index.php/revistaeducate/article/download/367/559/1917), que cita a la DGEST (2013).
- [Programa de la asignatura Desarrollo Sustentable](https://transparencia.itsacayucan.edu.mx/fracciones/fraccion43/programas/civil/Asignaturas%20Comunes/Desarollo%20Sustentable.pdf), publicado por el ITS de Acayucan.
