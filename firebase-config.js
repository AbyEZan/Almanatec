/* Conexión con Firebase (versión 0.9).
   Mientras valga null, Almanatec funciona como antes: datos.json + modo editor local (#editar).
   Para activar la nube, pega aquí el objeto firebaseConfig de tu proyecto:
   Consola de Firebase → Configuración del proyecto → Tus apps → App web.
   Estos valores son públicos por diseño: lo que protege los datos son las reglas de Firestore (firestore.rules). */
const FIREBASE_CONFIG = null;
/* Ejemplo:
const FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto",
  appId: "1:123456789:web:abc123"
};
*/
