# C.L.A.U.D.I.O.
**C**ontrolador **L**ingüístico **A**utónomo y **U**nificado de **D**ispositivos, **I**ntegración y **O**rquestación

> Asistente personal de voz con IA (Claude) inspirado en J.A.R.V.I.S. Un mismo código base para controlar tu ecosistema híbrido: **App nativa en Android (APK con Capacitor 8)** y **Web / PWA en PC**.

- **Lingüístico:** Activación *offline* por palabra clave (*wake-word*) mediante **Vosk**, síntesis y reconocimiento de voz nativos, y grabación/transcripción de reuniones con identificación de hablantes vía **Gemini**.
- **Autónomo:** Procesamiento local en segundo plano y gestión de credenciales (*API keys*) almacenadas exclusivamente en el dispositivo, sin intermediarios.
- **Unificado:** Arquitectura multiplataforma sincronizada desde una única fuente (`www/`) compilada y desplegada automáticamente con **GitHub Actions**.
- **Dispositivos, Integración y Orquestación:** Puente operativo entre teléfono, PC y aplicaciones externas mediante comandos de voz y protocolos configurables.

El nombre es configurable desde Protocolos.

---

## Descargar la app
Cada cambio en `main` compila la APK automáticamente (GitHub Actions) y la publica en
**Releases → "Claudio — última versión"**. Descargá `Claudio.apk` desde el teléfono,
permití "instalar apps de origen desconocido" e instalala.

## Configuración inicial
⚙ Protocolos → pegá tu clave de API de [console.anthropic.com](https://console.anthropic.com/settings/keys) → Guardar.
Ahí también elegís voz, velocidad, tono, modelo y tu contexto personal.

## Activación por voz ("Claudio")
Solo en la app Android. Escucha el nombre del asistente sin conexión con [Vosk](https://alphacephei.com/vosk/)
(open source, modelo pequeño en español). No requiere cuentas ni claves.
1. ⚙ Protocolos → Activación por voz → activar → Guardar (pide permiso de micrófono y notificaciones).
2. Tocá **"Permitir abrir sobre otras apps"** para que se abra sola desde cualquier pantalla.
3. Ajustá la **sensibilidad** si no te escucha (subir) o si se activa sola (bajar).

Mientras está atento, Android muestra una notificación fija. Al detectar el nombre suena un tono y empieza a escucharte.
El modelo se descarga en la compilación (GitHub Actions); no está versionado en el repo.

## Modo reunión (solo Android)
Graba el audio de una reunión en segundo plano (micrófono o audio del teléfono), sin video, en archivos M4A de 25 minutos
guardados en **Música / Claudio Reuniones**. Mientras graba, Claudio no escucha ni habla. Se inicia diciendo
"Claudio, empezá la reunión" o desde el botón del círculo (arriba a la derecha). Los audios se comparten con Gemini para transcribirlos
con hablantes. Detalles en [docs/Manual Modo Reunion.md](docs/Manual%20Modo%20Reunion.md).

## Estructura
| Carpeta | Qué es |
|---|---|
| `www/` | La app (HTML/CSS/JS). Es lo que se publica en Pages y lo que va dentro de la APK. |
| `android/` | Proyecto Android generado por Capacitor 8. |
| `assets/` | Ícono y splash fuente (regenerar con `npm run assets`). |
| `.github/workflows/` | Compilación de la APK y publicación web. |

## Nube (Firebase) e inicio de sesión con Google
La memoria se sincroniza en Firestore bajo `clientes/{uid}` (reglas en `firestore.rules`). Las claves de API nunca suben.

| Dónde | Cómo inicia sesión | Qué necesita en Firebase |
|---|---|---|
| APK Android | Login **nativo** de Google (`@capacitor-firebase/authentication`, selector de cuentas del teléfono) | App Android `com.thedomstudio.jarvis` con la huella SHA-1 cargada y `android/app/google-services.json` en el repo |
| Windows (Electron) | Abre el navegador en `login-escritorio.html` (Pages); el token vuelve a Claudio por `127.0.0.1:48713/__nube` | Dominio autorizado `thedomstudioweb.github.io` |
| PWA (navegador) | Ventana emergente de Google | Dominio autorizado `thedomstudioweb.github.io` |

Huella de la APK (firma fija `android/app/debug.keystore`):
- SHA-1: `A5:03:2C:A8:F9:F4:4B:B4:6E:8C:80:58:6B:31:5F:78:CD:10:66:7B`
- SHA-256: `EA:07:B0:19:56:7F:F2:20:DB:A1:50:FC:DC:05:EA:0E:64:D0:7B:55:31:26:2A:0C:71:14:6E:AE:FC:12:03:EA`

Sin `google-services.json` la compilación de la APK se frena a propósito (la app se cerraría al abrir).

## Desarrollo local (opcional)
```bash
npm install
npx cap sync android
npx cap open android   # abre Android Studio
```

## Seguridad
La clave de API se guarda solo en el dispositivo. Es una app de uso personal.
Para distribuirla a terceros, mover la llamada a la API a un backend (ej. Cloudflare Worker).
