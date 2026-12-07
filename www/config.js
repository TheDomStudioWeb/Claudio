/* Nube de Claudio — opcional y gratis.
   Activa la memoria compartida entre tus dispositivos (teléfono y PC) y, más adelante,
   la separación por cliente (cada usuario ve solo lo suyo).

   Para activarla:
   1) Entrá a https://console.firebase.google.com y creá un proyecto (plan Spark, gratis).
   2) Activá  Authentication > Sign-in method > Google.
   3) Activá  Firestore Database  (modo producción) y pegá las reglas del archivo
      firestore.rules que está en la raíz del repo.
   4) En Configuración del proyecto > Tus apps > Web, copiá el objeto de configuración
      y pegalo abajo, reemplazando  null.

   Mientras esto sea null, Claudio funciona igual que siempre: la memoria queda
   solo en este dispositivo y la clave de API nunca se mueve de acá. */

window.CLAUDIO_FIREBASE_CONFIG = {
    apiKey: "AIzaSyDUxV_DDoVwODCTnSVQHYgz4Q7-NHws3H8",
    authDomain: "claudio-app-b539c.firebaseapp.com",
    projectId: "claudio-app-b539c",
    storageBucket: "claudio-app-b539c.firebasestorage.app",
    messagingSenderId: "499909881020",
    appId: "1:499909881020:web:5e6a2ebbdcd772f84e74b9"
  };

/* Ejemplo de cómo queda una vez pegada tu configuración:

window.CLAUDIO_FIREBASE_CONFIG = {
  apiKey: "AIza……",
  authDomain: "claudio-xxxx.firebaseapp.com",
  projectId: "claudio-xxxx",
  storageBucket: "claudio-xxxx.appspot.com",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:xxxxxxxxxxxx"
};

*/
