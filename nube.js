/* Almanatec 0.9: Firebase (Auth + Firestore) con la misma forma que usa index.html.
   Se carga solo si FIREBASE_CONFIG existe; si falla, la página sigue en modo local. */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut }
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager,
  doc, collection, setDoc, deleteDoc, onSnapshot, getDocs, query, limit }
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

/* Sin conexión, Firestore guarda la escritura en el dispositivo y la confirma al volver la red.
   Esperamos máximo 3 s para que la pantalla no se quede congelada. */
const rapido = p => { p.catch(() => {}); return Promise.race([p, new Promise(r => setTimeout(r, 3000))]); };
const nuevoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export async function iniciar(cfg) {
  const app = initializeApp(cfg);
  const auth = getAuth(app);
  const fdb = initializeFirestore(app, {
    localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() })
  });
  /* espera a que Firebase recupere la sesión guardada */
  await new Promise(ok => { const off = onAuthStateChanged(auth, () => { off(); ok(); }); });

  const docu = p => ({
    id: p.split("/").pop(),
    set: v => rapido(setDoc(doc(fdb, p), v)),
    delete: () => rapido(deleteDoc(doc(fdb, p)))
  });
  const db = {
    doc: docu,
    collection: p => ({
      doc: id => docu(p + "/" + (id || nuevoId())),
      add: async function (v) { await this.doc().set(v); },
      onSnapshot: (f, err) => onSnapshot(collection(fdb, p),
        s => f({ docs: s.docs.map(d => ({ id: d.id, data: () => d.data() })) }), err)
    })
  };

  return {
    db,
    usuario: () => auth.currentUser,
    entrar: (correo, clave) => signInWithEmailAndPassword(auth, correo, clave),
    salir: () => signOut(auth),
    /* Las reglas deciden quién edita. Aquí solo se prueba si esta cuenta puede leer lo privado. */
    async esEditor() {
      if (!auth.currentUser) return false;
      try { await getDocs(query(collection(fdb, "data/privado/alumnos"), limit(1))); return true; }
      catch (e) { return e.code !== "permission-denied"; }
    }
  };
}
